import * as THREE from "three";

export const planetPositions = {
  earth: {
    camera: new THREE.Vector3(-1.6, 0.6, 4.5),
    target: new THREE.Vector3(-1.6, 0.2, 0),
  },

  moon: {
    camera: new THREE.Vector3(3.2, 0.4, 2.8),
    target: new THREE.Vector3(3.0, 0, 0),
  },

  saturn: {
    camera: new THREE.Vector3(9.5, 2.5, -9),
    target: new THREE.Vector3(10, 2, -15),
  },
};