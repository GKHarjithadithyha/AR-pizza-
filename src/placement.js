import * as THREE from 'three';

const DEFAULT_SCALE = 0.15;
const MIN_SCALE = 0.06;
const MAX_SCALE = 0.42;

export class PlacementController {
  constructor({ scene, renderer, camera }) {
    this.scene = scene;
    this.renderer = renderer;
    this.camera = camera;

    this.session = null;
    this.referenceSpace = null;
    this.viewerSpace = null;
    this.hitTestSource = null;

    this.reticle = this.createReticle();
    this.scene.add(this.reticle);

    this.modelTemplate = null;
    this.placedObject = null;

    this.currentHitResult = null;
    this.lastPlacedMatrix = new THREE.Matrix4();
    this.anchorCreationAvailable = false;

    this.anchor = null;
    this.anchorSpace = null;

    this.activePointers = new Map();
    this.gestureState = {
      mode: 'none',
      moved: false,
      lastX: 0,
      startDistance: 0,
      startScale: 1
    };
  }

  createReticle() {
    const ring = new THREE.RingGeometry(0.07, 0.09, 32).rotateX(-Math.PI / 2);
    const dot = new THREE.CircleGeometry(0.012, 24).rotateX(-Math.PI / 2);

    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xf4b400,
      opacity: 0.9,
      transparent: true,
      side: THREE.DoubleSide
    });

    const dotMat = new THREE.MeshBasicMaterial({
      color: 0xfff3cf,
      opacity: 0.9,
      transparent: true,
      side: THREE.DoubleSide
    });

    const ringMesh = new THREE.Mesh(ring, ringMat);
    const dotMesh = new THREE.Mesh(dot, dotMat);

    const group = new THREE.Group();
    group.add(ringMesh);
    group.add(dotMesh);
    group.matrixAutoUpdate = false;
    group.visible = false;
    return group;
  }

  setModelTemplate(model) {
    this.modelTemplate = model;
  }

  async onSessionStart(session) {
    this.session = session;
    this.referenceSpace = this.renderer.xr.getReferenceSpace();

    this.viewerSpace = await session.requestReferenceSpace('viewer');
    this.hitTestSource = await session.requestHitTestSource({
      space: this.viewerSpace
    });
  }

  onSessionEnd() {
    if (this.hitTestSource) {
      this.hitTestSource.cancel();
    }

    this.hitTestSource = null;
    this.viewerSpace = null;
    this.referenceSpace = null;
    this.session = null;

    this.reticle.visible = false;
    this.currentHitResult = null;
    this.anchorCreationAvailable = false;
    this.clearPlacement();
    this.activePointers.clear();
    this.gestureState.mode = 'none';
  }

  clearPlacement() {
    if (this.placedObject) {
      this.scene.remove(this.placedObject);
      this.placedObject = null;
    }

    this.anchor = null;
    this.anchorSpace = null;
  }

  update(frame) {
    if (!frame || !this.referenceSpace || !this.hitTestSource) {
      this.reticle.visible = false;
      return;
    }

    const hitTestResults = frame.getHitTestResults(this.hitTestSource);
    if (hitTestResults.length === 0) {
      this.currentHitResult = null;
      this.reticle.visible = false;
      return;
    }

    const hit = hitTestResults[0];
    this.anchorCreationAvailable = typeof hit.createAnchor === 'function';
    const pose = hit.getPose(this.referenceSpace);
    if (!pose) {
      this.currentHitResult = null;
      this.reticle.visible = false;
      return;
    }

    this.currentHitResult = hit;
    this.reticle.visible = true;
    this.reticle.matrix.fromArray(pose.transform.matrix);

    this.updatePlacedObjectFromAnchor(frame);
  }

  updatePlacedObjectFromAnchor(frame) {
    if (!this.placedObject || !this.anchorSpace || !this.referenceSpace) {
      return;
    }

    const pose = frame.getPose(this.anchorSpace, this.referenceSpace);
    if (!pose) {
      return;
    }

    const anchorMatrix = new THREE.Matrix4().fromArray(pose.transform.matrix);
    anchorMatrix.multiply(this.lastPlacedMatrix);

    this.placedObject.position.setFromMatrixPosition(anchorMatrix);
    this.placedObject.quaternion.setFromRotationMatrix(anchorMatrix);
    this.placedObject.updateMatrixWorld(true);
  }

  async placeAtReticle() {
    if (!this.modelTemplate || !this.currentHitResult || !this.referenceSpace) {
      return false;
    }

    this.clearPlacement();

    const modelInstance = this.modelTemplate.clone(true);
    this.scene.add(modelInstance);
    this.placedObject = modelInstance;

    this.lastPlacedMatrix.identity();
    const hitPose = this.currentHitResult.getPose(this.referenceSpace);
    if (!hitPose) {
      return false;
    }

    const hitMatrix = new THREE.Matrix4().fromArray(hitPose.transform.matrix);
    this.placedObject.position.setFromMatrixPosition(hitMatrix);
    this.placedObject.quaternion.setFromRotationMatrix(hitMatrix);
    this.placedObject.scale.setScalar(DEFAULT_SCALE);
    this.placedObject.updateMatrixWorld(true);

    await this.tryCreateAnchor();
    return true;
  }

  async tryCreateAnchor() {
    this.anchor = null;
    this.anchorSpace = null;

    const hit = this.currentHitResult;
    if (!hit) {
      return;
    }

    // Prefer hit-test result anchors when available; otherwise use pose fallback.
    if (typeof hit.createAnchor === 'function') {
      try {
        this.anchor = await hit.createAnchor();
        this.anchorSpace = this.anchor.anchorSpace;
        this.lastPlacedMatrix.identity();
        return;
      } catch (error) {
        console.warn('Anchor creation from hit test failed; using static pose fallback.', error);
      }
    }

    // Fallback: keep model fixed at the placed transform in local space.
    this.anchor = null;
    this.anchorSpace = null;
    this.lastPlacedMatrix.identity();
  }

  hasValidHit() {
    return this.reticle.visible && !!this.currentHitResult;
  }

  hasPlacement() {
    return !!this.placedObject;
  }

  getDebugState() {
    return {
      hitTestReady: !!this.hitTestSource,
      hasValidHit: this.hasValidHit(),
      hasPlacement: this.hasPlacement(),
      anchorAvailable: this.anchorCreationAvailable,
      anchorAttached: !!this.anchorSpace
    };
  }

  onPointerDown(event) {
    this.activePointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

    if (!this.hasPlacement()) {
      this.gestureState.mode = 'tap';
      this.gestureState.moved = false;
      return;
    }

    if (this.activePointers.size === 1) {
      this.gestureState.mode = 'rotate';
      this.gestureState.moved = false;
      this.gestureState.lastX = event.clientX;
      return;
    }

    if (this.activePointers.size === 2) {
      const points = [...this.activePointers.values()];
      this.gestureState.mode = 'scale';
      this.gestureState.moved = false;
      this.gestureState.startDistance = distance(points[0], points[1]);
      this.gestureState.startScale = this.placedObject.scale.x;
    }
  }

  onPointerMove(event) {
    if (!this.activePointers.has(event.pointerId)) {
      return;
    }

    const previous = this.activePointers.get(event.pointerId);
    const next = { x: event.clientX, y: event.clientY };
    this.activePointers.set(event.pointerId, next);

    if (!this.hasPlacement()) {
      if (Math.abs(next.x - previous.x) > 4 || Math.abs(next.y - previous.y) > 4) {
        this.gestureState.moved = true;
      }
      return;
    }

    if (this.gestureState.mode === 'rotate' && this.activePointers.size === 1) {
      const deltaX = event.clientX - this.gestureState.lastX;
      if (Math.abs(deltaX) > 1) {
        this.gestureState.moved = true;
      }
      this.gestureState.lastX = event.clientX;
      this.placedObject.rotation.y += deltaX * 0.01;
      this.placedObject.updateMatrixWorld(true);
      return;
    }

    if (this.gestureState.mode === 'scale' && this.activePointers.size === 2) {
      const points = [...this.activePointers.values()];
      const currentDistance = distance(points[0], points[1]);
      const distanceDelta = Math.abs(currentDistance - this.gestureState.startDistance);
      if (distanceDelta > 2) {
        this.gestureState.moved = true;
      }

      if (this.gestureState.startDistance > 0) {
        const ratio = currentDistance / this.gestureState.startDistance;
        const nextScale = THREE.MathUtils.clamp(this.gestureState.startScale * ratio, MIN_SCALE, MAX_SCALE);
        this.placedObject.scale.setScalar(nextScale);
        this.placedObject.updateMatrixWorld(true);
      }
    }
  }

  onPointerUp(event) {
    const hadPointer = this.activePointers.delete(event.pointerId);
    if (!hadPointer) {
      return { shouldPlace: false };
    }

    if (this.activePointers.size === 0) {
      const shouldPlace = this.gestureState.mode === 'tap' && !this.gestureState.moved;
      this.gestureState.mode = 'none';
      return { shouldPlace };
    }

    if (this.activePointers.size === 1 && this.hasPlacement()) {
      const [remaining] = this.activePointers.values();
      this.gestureState.mode = 'rotate';
      this.gestureState.lastX = remaining.x;
      return { shouldPlace: false };
    }

    return { shouldPlace: false };
  }
}

function distance(a, b) {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return Math.sqrt(dx * dx + dy * dy);
}
