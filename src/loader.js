import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

export async function loadPizzaModel() {
  const loader = new GLTFLoader();
  
  return new Promise((resolve, reject) => {
    loader.load('/pizza.glb', (gltf) => {
      const model = gltf.scene;
      
      model.scale.set(0.15, 0.15, 0.15);
      
      model.traverse((child) => {
        if (child.isMesh) {
          child.castShadow = true;
          child.receiveShadow = true;
        }
      });
      
      resolve(model);
    }, undefined, (error) => reject(error));
  });
}
