import * as THREE from 'three';

export function createScene() {
  const scene = new THREE.Scene();
  
  // Clean ambient lighting
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
  scene.add(ambientLight);
  
  // Directional light to give shadow logic in 3D forms
  const directionalLight = new THREE.DirectionalLight(0xffffff, 0.6);
  directionalLight.position.set(1, 4, 2);
  directionalLight.castShadow = true;
  scene.add(directionalLight);

  return scene;
}

export function createCamera() {
  // WebXR automatically controls the camera's pose when active, 
  // but we still need to initialize the main viewpoint camera.
  return new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.01, 20);
}
