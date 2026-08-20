import * as THREE from "three";

export function latLonToVector(
  lat: number,
  lon: number,
  radius: number
) {
  // Blue Marble calibration
  lon -= 180;

  const phi = THREE.MathUtils.degToRad(90 - lat);
  const theta = THREE.MathUtils.degToRad(lon);

  return new THREE.Vector3(
    radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}