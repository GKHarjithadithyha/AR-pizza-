import { createScene, createCamera } from './scene.js';
import { createRenderer, setupResize } from './renderer.js';
import { XRSessionManager } from './xr-session.js';
import { loadPizzaModel } from './loader.js';
import { PlacementController } from './placement.js';

let scene;
let camera;
let renderer;
let xrManager;
let pizzaTemplate = null;
let placementController;
let modelLoaded = false;
let xrSessionActive = false;
let repositionModeActive = false;
let lastFrameTime = 0;
let hudUpdateAccumulator = 0;

const state = {
  xrSupported: false,
  modelMissing: false
};

function setStatus(message, isError = false) {
  const statusIndicator = document.getElementById('status-indicator');
  statusIndicator.textContent = message;
  statusIndicator.classList.toggle('error', isError);
}

function setError(message = '') {
  const errorMsg = document.getElementById('error-msg');
  if (!message) {
    errorMsg.classList.add('hidden');
    errorMsg.textContent = '';
    return;
  }

  errorMsg.classList.remove('hidden');
  errorMsg.textContent = message;
}

function updateControls() {
  const startBtn = document.getElementById('start-ar-btn');
  const repositionBtn = document.getElementById('reposition-btn');
  const placeNowBtn = document.getElementById('place-now-btn');
  const resetBtn = document.getElementById('reset-btn');
  const exitBtn = document.getElementById('exit-ar-btn');

  startBtn.disabled = !modelLoaded || xrSessionActive;
  repositionBtn.disabled = !xrSessionActive;
  placeNowBtn.disabled = !xrSessionActive || !repositionModeActive;
  resetBtn.disabled = !xrSessionActive;
  exitBtn.disabled = !xrSessionActive;

  repositionBtn.classList.toggle('active', repositionModeActive);
  repositionBtn.textContent = `Reposition Mode: ${repositionModeActive ? 'On' : 'Off'}`;
}

function updateDebugHUD(fps = 0) {
  const fpsEl = document.getElementById('debug-fps');
  const hitEl = document.getElementById('debug-hit');
  const anchorEl = document.getElementById('debug-anchor');

  if (!fpsEl || !hitEl || !anchorEl || !placementController) {
    return;
  }

  const debug = placementController.getDebugState();
  fpsEl.textContent = String(Math.round(fps));

  if (!xrSessionActive) {
    hitEl.textContent = 'Idle';
  } else if (!debug.hitTestReady) {
    hitEl.textContent = 'Starting';
  } else {
    hitEl.textContent = debug.hasValidHit ? 'Tracking' : 'Searching';
  }

  if (!xrSessionActive) {
    anchorEl.textContent = 'Unknown';
  } else if (!debug.anchorAvailable) {
    anchorEl.textContent = 'Not Available';
  } else if (debug.anchorAttached) {
    anchorEl.textContent = 'Attached';
  } else {
    anchorEl.textContent = 'Available';
  }
}

async function init() {
  const startBtn = document.getElementById('start-ar-btn');
  const repositionBtn = document.getElementById('reposition-btn');
  const placeNowBtn = document.getElementById('place-now-btn');
  const resetBtn = document.getElementById('reset-btn');
  const exitBtn = document.getElementById('exit-ar-btn');

  scene = createScene();
  camera = createCamera();
  renderer = createRenderer();
  setupResize(camera, renderer);
  placementController = new PlacementController({ scene, renderer, camera });

  xrManager = new XRSessionManager(
    async (session) => {
      xrSessionActive = true;
      repositionModeActive = true;
      lastFrameTime = 0;
      hudUpdateAccumulator = 0;
      setError();
      setStatus('AR session active • reposition mode ON, scan then tap');

      try {
        await placementController.onSessionStart(session);
      } catch (error) {
        setStatus('AR session active • hit-test unavailable', true);
        setError('Hit-test setup failed. Ensure this is a compatible mobile browser with WebXR hit-test support.');
        console.error('Hit-test initialization failed.', error);
      }

      updateControls();
    },
    () => {
      xrSessionActive = false;
      repositionModeActive = false;
      placementController.onSessionEnd();
      setStatus(modelLoaded ? 'Model loaded • ready to start AR' : 'Model missing', !modelLoaded);
      updateDebugHUD(0);
      updateControls();
    }
  );

  state.xrSupported = await xrManager.checkSupported();

  if (!state.xrSupported) {
    setStatus('Model pending • desktop AR may fail', false);
    setError('immersive-ar is not supported on this device/browser. You can still verify model loading and scene rendering on desktop.');
  }

  try {
    pizzaTemplate = await loadPizzaModel();
    placementController.setModelTemplate(pizzaTemplate);
    modelLoaded = true;
    state.modelMissing = false;
    setStatus(state.xrSupported ? 'Model loaded • ready to start AR' : 'Model loaded • AR unsupported on desktop');
    setError(state.xrSupported ? '' : 'On desktop, Start AR may fail gracefully. Test immersive-ar on Android Chrome over HTTPS.');
  } catch (error) {
    modelLoaded = false;
    state.modelMissing = true;
    setStatus('Model missing', true);
    setError('Failed to load /pizza.glb. AR start is blocked until the model exists in public/pizza.glb.');
    console.error('Fail-fast: pizza.glb missing or invalid. Blocking AR session start.', error);
  }

  startBtn.addEventListener('click', async () => {
    if (!modelLoaded) {
      setStatus('Model missing', true);
      setError('Cannot start AR because /pizza.glb failed to load.');
      return;
    }

    setStatus('Starting AR session...');
    setError();

    try {
      await xrManager.startSession(renderer);
    } catch (error) {
      xrSessionActive = false;
      setStatus('AR start failed on this device', true);
      setError('Failed to start immersive-ar session. This is expected on many desktop browsers; use Android Chrome over HTTPS for AR.');
      console.error('Desktop-safe XR start failure handled.', error);
      updateControls();
    }
  });

  resetBtn.addEventListener('click', () => {
    if (!xrSessionActive) return;

    placementController.clearPlacement();
    repositionModeActive = true;
    setStatus('Placement reset • reposition mode ON');
    updateControls();
  });

  repositionBtn.addEventListener('click', () => {
    if (!xrSessionActive) return;
    repositionModeActive = !repositionModeActive;
    setStatus(
      repositionModeActive
        ? 'Reposition mode ON • tap a surface to place'
        : 'Reposition mode OFF • drag to rotate, pinch to scale'
    );
    updateControls();
  });

  placeNowBtn.addEventListener('click', async () => {
    if (!xrSessionActive || !repositionModeActive) return;

    if (!placementController.hasValidHit()) {
      setStatus('No surface detected • move device and try again');
      return;
    }

    const placed = await placementController.placeAtReticle();
    if (placed) {
      repositionModeActive = false;
      setStatus('Pizza placed • drag to rotate, pinch to scale');
      updateControls();
    }
  });

  exitBtn.addEventListener('click', () => {
    if (!xrSessionActive) return;
    xrManager.endSession();
  });

  const canvas = renderer.domElement;
  canvas.addEventListener('pointerdown', (event) => {
    if (!xrSessionActive) return;
    placementController.onPointerDown(event);
  });

  canvas.addEventListener('pointermove', (event) => {
    if (!xrSessionActive) return;
    placementController.onPointerMove(event);
  });

  canvas.addEventListener('pointerup', async (event) => {
    if (!xrSessionActive) return;
    const { shouldPlace } = placementController.onPointerUp(event);
    if (!shouldPlace) return;

    if (!repositionModeActive) {
      return;
    }

    if (!placementController.hasValidHit()) {
      setStatus('No surface detected • move device and try again');
      return;
    }

    const placed = await placementController.placeAtReticle();
    if (placed) {
      repositionModeActive = false;
      setStatus('Pizza placed • drag to rotate, pinch to scale');
      updateControls();
    }
  });

  canvas.addEventListener('pointercancel', (event) => {
    if (!xrSessionActive) return;
    placementController.onPointerUp(event);
  });

  renderer.setAnimationLoop((timestamp, frame) => {
    placementController.update(frame);

    if (lastFrameTime > 0) {
      const dt = Math.max(1, timestamp - lastFrameTime);
      const fps = 1000 / dt;
      hudUpdateAccumulator += dt;
      if (hudUpdateAccumulator >= 150) {
        updateDebugHUD(fps);
        hudUpdateAccumulator = 0;
      }
    }
    lastFrameTime = timestamp;

    renderer.render(scene, camera);
  });

  updateDebugHUD(0);
  updateControls();
}

init();
