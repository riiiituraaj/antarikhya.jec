"use client";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, useGLTF } from "@react-three/drei";
import {
  Minus,
  Plus,
  Orbit,
  RefreshCw,
  RotateCw,
  Satellite,
} from "lucide-react";
import * as T from "three";
import { clamp, mix, rotation, smooth } from "@/odyssey/scene";

function controls() {
  return {
    drag: new T.Quaternion(),
    speed: new T.Vector2(),
    orbit: new T.Vector2(),
    target: new T.Vector2(),
    pointer: new T.Vector2(),
    zoom: 1,
    scale: 1,
    dragging: false,
    cameraMode: false,
    reset: false,
    request: () => {},
  };
}
type Motion = ReturnType<typeof controls>;
function turn(m: Motion, x: number, y: number) {
  if (m.cameraMode) {
    m.orbit.x += x;
    m.orbit.y = clamp(m.orbit.y + y, -0.9, 0.9);
  } else m.drag.premultiply(rotation(y, x)).normalize();
}
function SatelliteModel({
  motionRef,
  onReady,
}: {
  motionRef: React.RefObject<Motion>;
  onReady: (v: boolean) => void;
}) {
  const { scene } = useGLTF("/models/satellite.glb");
  const model = useMemo(() => {
    const clone = scene.clone(true),
      box = new T.Box3().setFromObject(clone),
      size = box.getSize(new T.Vector3());
    clone.position.sub(box.getCenter(new T.Vector3()));
    const pivot = new T.Group();
    pivot.add(clone);
    pivot.scale.setScalar(4 / Math.max(size.x, size.y, size.z, 1e-6));
    return pivot;
  }, [scene]);
  const frame = useThree((s) => s.gl.domElement);
  const request = useThree((s) => s.invalidate);
  const lamp = useRef<T.DirectionalLight>(null);
  const phase = useRef(0);
  useEffect(() => {
    const m = motionRef.current;
    onReady(true);
    m.request = request;
    const section = frame.closest("section")!,
      root = section.closest(".odyssey")!;
    const abort = new AbortController(),
      signal = abort.signal;
    const observer = new IntersectionObserver(() => request());
    observer.observe(section);
    const mutation = new MutationObserver(() => request());
    mutation.observe(root, {
      attributes: true,
      attributeFilter: ["data-view"],
    });
    mutation.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    window.addEventListener("scroll", () => request(), {
      passive: true,
      signal,
    });
    window.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType === "mouse" && !m.dragging) {
          m.target.set(
            (2 * e.clientX) / innerWidth - 1,
            (2 * e.clientY) / innerHeight - 1,
          );
          const rect = section.getBoundingClientRect();
          if (rect.top < innerHeight && rect.bottom > 0) request();
        }
      },
      { signal },
    );
    let x = 0,
      y = 0,
      last = 0,
      active = -1;
    function release() {
      if (performance.now() - last > 100) m.speed.setScalar(0);
      m.dragging = false;
      active = -1;
      request();
    }
    frame.addEventListener(
      "pointerdown",
      (e) => {
        if (active !== -1 || e.button !== 0) return;
        frame.setPointerCapture(e.pointerId);
        active = e.pointerId;
        m.dragging = true;
        m.reset = false;
        m.speed.setScalar(0);
        x = e.clientX;
        y = e.clientY;
        last = performance.now();
        request();
      },
      { signal },
    );
    frame.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerId !== active) return;
        const now = performance.now(),
          dt = clamp((now - last) * 0.001, 0.006, 0.09),
          factor = 3.8 / frame.clientWidth;
        const dx = clamp((e.clientX - x) * factor, -0.45, 0.45),
          dy = clamp((e.clientY - y) * factor, -0.45, 0.45);
        turn(m, dx, dy);
        m.speed
          .lerp(new T.Vector2(dx / dt, dy / dt), 1 - Math.exp(-35 * dt))
          .clampLength(0, 2.6);
        x = e.clientX;
        y = e.clientY;
        last = now;
        request();
      },
      { signal },
    );
    frame.addEventListener("lostpointercapture", release, { signal });
    window.addEventListener("blur", release, { signal });
    return () => {
      abort.abort();
      observer.disconnect();
      mutation.disconnect();
      m.request = () => {};
    };
  }, [frame, motionRef, onReady, request]);
  useFrame(({ camera, size }, elapsed) => {
    const m = motionRef.current;
    const section = frame.closest("section")!;
    const rect = section.getBoundingClientRect();
    if (
      rect.bottom < 0 ||
      rect.top > innerHeight ||
      frame.closest("[data-view]")
    )
      return;
    const reduced = document.documentElement.classList.contains("reduced"),
      dt = Math.min(0.06, elapsed),
      k = reduced ? 1 : 1 - Math.exp(-10 * dt);
    if (!reduced) phase.current += dt;
    const t = reduced ? 0 : -rect.top / innerHeight;
    const arrive = smooth(t, -0.86, -0.025),
      bank = smooth(t, -0.55, 0.04),
      depart = smooth(t, 0.36, 1.24),
      weight = arrive * (1 - depart);
    m.pointer.lerp(reduced ? new T.Vector2() : m.target, k);
    if (m.reset) {
      m.drag.slerp(new T.Quaternion(), k);
      m.orbit.multiplyScalar(1 - k);
      if (m.drag.angleTo(new T.Quaternion()) + m.orbit.length() < 0.001)
        m.reset = false;
    }
    if (!m.dragging && !reduced && m.speed.lengthSq() > 0.0001) {
      turn(m, m.speed.x * dt, m.speed.y * dt);
      m.speed.multiplyScalar(Math.exp(-4.1 * dt));
    }
    m.scale = mix(m.scale, m.zoom, k);
    const cursor = m.pointer,
      drift = Math.sin(phase.current * 0.44);
    const yaw =
      -0.92 +
      1.56 * arrive +
      0.41 * bank +
      depart * 1.42 +
      weight * (cursor.x * 0.12 + m.orbit.x);
    const pitch =
      0.04 +
      0.5 * bank -
      0.68 * depart +
      weight * (m.orbit.y - cursor.y * 0.085);
    const fit = 5.92 / Math.min(size.width / size.height, 1);
    const range =
      (fit * (1 + 4.6 * (1 - arrive) + 2.75 * depart)) /
      mix(1, m.scale, weight);
    camera.position.setFromSphericalCoords(range, Math.PI / 2 - pitch, yaw);
    camera.lookAt(0, 0, 0);
    camera.rotateZ(
      0.29 - 0.17 * arrive - 0.29 * bank + 0.6 * depart + 0.028 * drift,
    );
    const authored = rotation(
      -0.27 + 0.19 * arrive,
      -0.55 * (1 - arrive) + 0.37 * depart,
      0.15,
    );
    const ambient = rotation(
      0.027 * drift,
      Math.sin(phase.current * 0.31) * 0.042,
    );
    const influence = rotation(cursor.y * 0.055, cursor.x * 0.06);
    const manual = new T.Quaternion().slerp(m.drag, weight);
    // Drag in the view plane, then transform back into the authored camera frame.
    const local = camera.quaternion
      .clone()
      .multiply(manual)
      .multiply(camera.quaternion.clone().invert());
    model.quaternion
      .copy(local)
      .multiply(influence)
      .multiply(ambient)
      .multiply(authored);
    model.position.set(-0.38 * (1 - arrive) + 0.95 * depart, 0.06 * drift, 0);
    if (lamp.current) {
      lamp.current.position.set(
        2.8 + cursor.x * 1.65,
        4.8 - cursor.y,
        4.5 - 7 * arrive,
      );
      lamp.current.intensity = 0.8 + 3.4 * weight;
    }
    if (!reduced || m.reset) request();
  });
  return (
    <>
      <directionalLight ref={lamp} />
      <primitive object={model} />
    </>
  );
}
export default function SatelliteView() {
  const [ready, onReady] = useState(false),
    motionRef = useRef(controls()),
    [orbit, setOrbit] = useState(false);
  return (
    <>
      {!ready && (
        <div
          className="satellite-icon"
          role="status"
          aria-label="Loading spacecraft"
        >
          <Satellite size={90} />
        </div>
      )}
      <Canvas
        frameloop="demand"
        camera={{ position: [5, 3, 2], fov: 43, near: 0.1, far: 100 }}
        dpr={[1, 1.4]}
        gl={{ alpha: true, antialias: true }}
      >
        <Environment frames={1} resolution={64}>
          <Lightformer intensity={4} position={[0, 3, 4]} scale={[6, 4, 1]} />
          <Lightformer
            intensity={2.4}
            position={[-4, 1, 0]}
            rotation={[0, Math.PI / 2, 0]}
            scale={[3, 7, 1]}
          />
          <Lightformer
            color="#84bbff"
            intensity={2.3}
            position={[4, -2, -1]}
            rotation={[0, -Math.PI / 2, 0]}
            scale={[5, 5, 1]}
          />
        </Environment>
        <ambientLight intensity={0.76} />
        <directionalLight
          color="#96bcff"
          intensity={1.22}
          position={[-3, -2, 4]}
        />
        <Suspense fallback={null}>
          <SatelliteModel motionRef={motionRef} onReady={onReady} />
        </Suspense>
      </Canvas>
      {ready && (
        <div className="craftTools glass">
          <button
            aria-label="Orbit spacecraft"
            aria-pressed={orbit}
            onClick={() => {
              const m = motionRef.current;
              m.speed.setScalar(0);
              m.cameraMode = !orbit;
              setOrbit(!orbit);
            }}
          >
            <Orbit />
          </button>
          <button
            aria-label="Rotate spacecraft"
            onClick={() => {
              const m = motionRef.current;
              m.reset = false;
              turn(m, 0.4, 0);
              m.request();
            }}
          >
            <RotateCw />
          </button>
          <button
            aria-label="Zoom out spacecraft"
            onClick={() => {
              const m = motionRef.current;
              m.zoom = Math.max(0.66, m.zoom - 0.12);
              m.request();
            }}
          >
            <Minus />
          </button>
          <button
            aria-label="Zoom in spacecraft"
            onClick={() => {
              const m = motionRef.current;
              m.zoom = Math.min(1.22, m.zoom + 0.12);
              m.request();
            }}
          >
            <Plus />
          </button>
          <button
            aria-label="Reset spacecraft"
            onClick={() => {
              const m = motionRef.current;
              m.reset = true;
              m.zoom = 1;
              m.speed.setScalar(0);
              m.request();
            }}
          >
            <RefreshCw />
          </button>
        </div>
      )}
    </>
  );
}
