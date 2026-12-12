import * as THREE from "three";

export function latLonToVector(lat: number, lon: number, radius: number) {
  // Three.js sphere UVs put the prime meridian on +X and east toward -Z.
  const phi = THREE.MathUtils.degToRad(90 - lat);
  const theta = THREE.MathUtils.degToRad(lon);

  return new THREE.Vector3(
    radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    -radius * Math.sin(phi) * Math.sin(theta),
  );
}
