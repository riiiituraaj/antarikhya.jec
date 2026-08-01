"use client";

import { useMemo } from "react";
import * as THREE from "three";

export default function Atmosphere() {
  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        glowColor: {
          value: new THREE.Color("#6CB8FF"),
        },
      },

      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vViewDir;

        void main() {

          vec4 mvPosition = modelViewMatrix * vec4(position,1.0);

          vViewDir = normalize(-mvPosition.xyz);

          vNormal = normalize(normalMatrix * normal);

          gl_Position = projectionMatrix * mvPosition;

        }
      `,

      fragmentShader: `
        uniform vec3 glowColor;

        varying vec3 vNormal;
        varying vec3 vViewDir;

        void main(){

          float fresnel = pow(
            1.0 - max(dot(vNormal, vViewDir),0.0),
            5.0
          );

          fresnel *= 0.35;

          gl_FragColor = vec4(
            glowColor,
            fresnel
          );
        }
      `,

      side: THREE.BackSide,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
  }, []);

  return (
    <mesh scale={1.018}>
      <sphereGeometry args={[2, 128, 128]} />
      <primitive object={material} attach="material" />
    </mesh>
  );
}