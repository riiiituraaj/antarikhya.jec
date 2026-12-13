import * as T from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { names, solarBodies, type Solar } from "../scene";
import { facts, AU } from "./measurements";
import {
  days,
  Clock,
  orbit,
  point,
  position,
  rad,
  lunarAngle,
  spinAngle,
  MAX,
  MIN,
  type XYZ,
} from "./physics";
export type CameraMode =
  "Overview" | "Top down" | "Ecliptic" | "Free" | "Track";
export const overlays = [
  "Names",
  "Orbits",
  "Past path",
  "Moon orbit",
  "Spin axes",
  "Velocity",
  "Apsides",
  "Ecliptic grid",
  "Measure line",
] as const;
export type Layer = (typeof overlays)[number];
export type Opts = {
  id: Solar;
  other: Solar;
  clock: Clock;
  linear: boolean;
  camera: CameraMode;
  layers: Layer[];
  quality: number;
  reduce: boolean;
  select: (id: Solar) => void;
};
const sizes: Record<Solar, number> = {
  sun: 0.66,
  mercury: 0.083,
  venus: 0.134,
  earth: 0.148,
  moon: 0.052,
  mars: 0.116,
  jupiter: 0.36,
  saturn: 0.29,
  uranus: 0.22,
  neptune: 0.21,
};
const colors: Record<Solar, number> = {
  sun: 0xffcf88,
  mercury: 0xb5a799,
  venus: 0xffcc80,
  earth: 0x7fc9ff,
  moon: 0xd5d7e0,
  mars: 0xe98157,
  jupiter: 0xf2bb8e,
  saturn: 0xffe0a4,
  uranus: 0xa1ede8,
  neptune: 0x6f9bff,
};
// Right handed Three.js world with +Y ecliptic north.
const vec = ([x, y, z]: XYZ) => new T.Vector3(x, z, -y);
export function makeSystem(host: HTMLDivElement, state: Opts) {
  const render = new T.WebGLRenderer({
    alpha: true,
    antialias: true,
    logarithmicDepthBuffer: true,
  });
  const canvas = render.domElement;
  host.append(canvas);
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(44, 1, 0.000001, 1000);
  const control = new OrbitControls(camera, canvas);
  control.enableDamping = true;
  control.dampingFactor = 0.11;
  control.maxDistance = 165;
  const solarLight = new T.PointLight(0xfff4e7, 2.35, 0, 0);
  scene.add(solarLight, new T.AmbientLight(0xbdd4ff, 0.32));
  const geometry = new T.SphereGeometry(1, 64, 40),
    loader = new T.TextureLoader();
  const maps: T.Texture[] = [];
  function map(url: string) {
    const texture = loader.load(url, () => {
      dirty = true;
    });
    texture.colorSpace = T.SRGBColorSpace;
    texture.anisotropy = 2;
    maps.push(texture);
    return texture;
  }
  const zones = new T.GridHelper(72, 36, 0x6292b9, 0x254465);
  zones.material.transparent = true;
  zones.material.opacity = 0.2;
  scene.add(zones);
  function line(color: number, alpha: number, points: T.Vector3[]) {
    const l = new T.Line(
      new T.BufferGeometry().setFromPoints(points),
      new T.LineBasicMaterial({
        color,
        transparent: true,
        opacity: alpha,
        depthWrite: false,
      }),
    );
    scene.add(l);
    return l;
  }
  const measure = line(0xffe5b7, 0.9, [new T.Vector3(), new T.Vector3()]);
  const trail = line(
    0xffe3a8,
    0.95,
    Array.from({ length: 49 }, () => new T.Vector3()),
  );
  trail.frustumCulled = false;
  let lastTrail = "";
  const entries = solarBodies.map((id) => {
    const url =
      id === "earth"
        ? "/textures/earth/earth_day_2k.webp"
        : id === "moon"
          ? "/textures/moon/moon_2k.webp"
          : id === "saturn"
            ? "/textures/saturn/saturn_2k.webp"
            : "/odyssey/atlas/" + id + "-2048.webp";
    const mat =
      id === "sun"
        ? new T.MeshBasicMaterial({ map: map(url) })
        : new T.MeshLambertMaterial({ map: map(url) });
    const mesh = new T.Mesh(geometry, mat);
    const anchor = new T.Group(),
      axle = new T.Group();
    scene.add(anchor);
    anchor.add(axle);
    axle.add(mesh);
    if (id === "jupiter") mesh.scale.y = 0.935;
    if (id === "saturn") {
      const ring = new T.RingGeometry(1.18, 2.34, 128);
      const uv = ring.attributes.uv;
      for (let j = 0; j < uv.count; j++)
        uv.setXY(
          j,
          (new T.Vector3()
            .fromBufferAttribute(ring.attributes.position, j)
            .length() -
            1.18) /
            1.16,
          0.5,
        );
      const band = new T.Mesh(
        ring,
        new T.MeshBasicMaterial({
          map: map("/textures/saturn/saturn_ring_2k.webp"),
          transparent: true,
          side: T.DoubleSide,
          depthWrite: false,
        }),
      );
      band.rotation.x = Math.PI / 2;
      axle.add(band);
    }
    if (id === "sun") {
      const halo = new T.Sprite(
        new T.SpriteMaterial({
          map: glow(),
          blending: T.AdditiveBlending,
          transparent: true,
          depthWrite: false,
        }),
      );
      halo.scale.setScalar(4.8);
      anchor.add(halo);
    }
    const axis = line(0xffd288, 0.9, [
      new T.Vector3(0, -1.55, 0),
      new T.Vector3(0, 1.55, 0),
    ]);
    axle.add(axis);
    const path = line(
      colors[id],
      0.46,
      Array.from({ length: 241 }, () => new T.Vector3()),
    );
    const arrow = new T.ArrowHelper(
      new T.Vector3(1, 0, 0),
      new T.Vector3(),
      1,
      0x99f0ed,
    );
    scene.add(arrow);
    const marks = [0, 1].map(() => {
      const m = new T.Mesh(
        geometry,
        new T.MeshBasicMaterial({ color: 0xffd798 }),
      );
      scene.add(m);
      return m;
    });
    const tag = document.createElement("button");
    tag.textContent = names[id];
    tag.className = "orbitLabel";
    tag.setAttribute("aria-label", "Track " + names[id]);
    tag.onclick = () => state.select(id);
    host.append(tag);
    mesh.userData.id = id;
    return { id, anchor, mesh, axle, path, axis, marks, tag, arrow };
  });
  function glow() {
    const el = document.createElement("canvas");
    el.width = el.height = 128;
    const ctx = el.getContext("2d")!,
      g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, "#fff5cb");
    g.addColorStop(0.38, "#ff9924aa");
    g.addColorStop(0.52, "#ff95222e");
    g.addColorStop(1, "#ff880000");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    const tex = new T.CanvasTexture(el);
    maps.push(tex);
    return tex;
  }
  const abort = new AbortController(),
    signal = abort.signal;
  let lunarStamp = -Infinity;
  let dirty = true,
    playingLast = false,
    dead = false,
    prior = 0,
    raf = 0,
    transition = 0,
    previous = "",
    stamp = "",
    width = 0,
    height = 0,
    quality = 0;
  const panStart = new T.Vector2();
  const ray = new T.Raycaster();
  canvas.addEventListener(
    "pointerdown",
    (e) => {
      panStart.set(e.clientX, e.clientY);
    },
    { signal },
  );
  canvas.addEventListener(
    "pointerup",
    (e) => {
      if (
        e.button !== 0 ||
        panStart.distanceTo(new T.Vector2(e.clientX, e.clientY)) > 5
      )
        return;
      const r = canvas.getBoundingClientRect();
      ray.setFromCamera(
        new T.Vector2(
          (2 * (e.clientX - r.left)) / r.width - 1,
          1 - (2 * (e.clientY - r.top)) / r.height,
        ),
        camera,
      );
      const hit = ray.intersectObjects(
        entries.map((o) => o.mesh),
        false,
      )[0];
      if (hit) state.select(hit.object.userData.id);
    },
    { signal },
  );
  canvas.addEventListener(
    "webglcontextrestored",
    () => {
      dirty = true;
    },
    { signal },
  );
  control.addEventListener("change", () => {
    dirty = true;
  });
  control.addEventListener("start", () => {
    transition = 1;
  });
  function radius(id: Solar) {
    return state.linear ? facts[id].radius / AU : sizes[id];
  }
  function scale(id: Solar, d: number) {
    if (state.linear || id === "sun") return 1;
    const a = orbit(id, d).a;
    return (id === "moon" ? 0.46 : 4.4 * Math.log1p(1.75 * a)) / a;
  }
  function world(id: Solar, d: number) {
    if (id === "moon")
      return vec(point(orbit("moon", d)))
        .multiplyScalar(scale(id, d))
        .add(vec(position("earth", d)).multiplyScalar(scale("earth", d)));
    return vec(position(id, d)).multiplyScalar(scale(id, d));
  }
  function rebuild(d: number) {
    for (const { id, path, marks, axle } of entries) {
      const f = facts[id];
      if (id === "sun") {
        axle.rotation.z = f.tilt * rad;
        continue;
      }
      const o = orbit(id, d);
      const attr = path.geometry.attributes.position,
        k = scale(id, d);
      for (let i = 0; i < attr.count; i++) {
        const p = vec(
          point(o, (2 * Math.PI * i) / (attr.count - 1)),
        ).multiplyScalar(k);
        attr.setXYZ(i, p.x, p.y, p.z);
      }
      attr.needsUpdate = true;
      path.geometry.computeBoundingSphere();
      marks.forEach((m, j) =>
        m.position.copy(vec(point(o, j * Math.PI)).multiplyScalar(k)),
      );
      const tilt = (f.spin < 0 ? f.tilt - 180 : f.tilt) * rad;
      axle.quaternion
        .setFromAxisAngle(new T.Vector3(0, 1, 0), o.node)
        .multiply(
          new T.Quaternion().setFromAxisAngle(
            new T.Vector3(1, 0, 0),
            o.i - tilt,
          ),
        );
    }
  }
  const startTarget = new T.Vector3(),
    startOffset = new T.Vector3(),
    lastTarget = new T.Vector3();
  let first = true;
  function frame(now: number) {
    if (dead || document.hidden) return;
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.1, (now - prior) / 1000 || 0.016);
    prior = now;
    const { clock, camera: mode, layers, id, linear, other, reduce } = state;
    const w = host.clientWidth,
      h = host.clientHeight;
    if (!w || !h) return;
    if (w !== width || h !== height || quality !== state.quality) {
      width = w;
      height = h;
      quality = state.quality;
      render.setPixelRatio(
        Math.min(
          devicePixelRatio,
          quality || Math.min(1.5, Math.sqrt(1700000 / (w * h))),
        ),
      );
      render.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      dirty = true;
      previous = "";
    }
    const timestamp = clock.read(now);
    if (
      clock.playing &&
      ((timestamp === MAX && clock.direction > 0) ||
        (timestamp === MIN && clock.direction < 0))
    )
      clock.change(now, { playing: false });
    const d = days(timestamp),
      key = mode + linear + (mode === "Track" ? id : "");
    if (
      !dirty &&
      !clock.playing &&
      !playingLast &&
      transition >= 1 &&
      previous === key
    ) {
      control.update(dt);
      return;
    }
    dirty = false;
    playingLast = clock.playing;
    const paths = String(linear) + Math.floor(d / 90);
    if (paths !== stamp) {
      rebuild(d);
      lunarStamp = d;
      stamp = paths;
    }
    const lunarPath = entries.find((e) => e.id === "moon")!.path;
    const lunarOrbit = orbit("moon", d),
      lunarScale = scale("moon", d);
    if (layers.includes("Moon orbit") && Math.abs(lunarStamp - d) > 0.5) {
      lunarStamp = d;
      const attr = lunarPath.geometry.attributes.position;
      for (let j = 0; j < attr.count; j++) {
        const p = vec(
          point(lunarOrbit, (Math.PI * 2 * j) / (attr.count - 1)),
        ).multiplyScalar(lunarScale);
        attr.setXYZ(j, p.x, p.y, p.z);
      }
      attr.needsUpdate = true;
    }
    const track = mode === "Track",
      selected = world(id, d),
      r = radius(id);
    // All samples precede the current date even during reverse playback.
    // The lunar trace is Earth-relative, like the lunar orbit overlay.
    trail.visible = layers.includes("Past path") && id !== "sun";
    const traceKey = id + linear + d;
    if (trail.visible && id !== "sun" && traceKey !== lastTrail) {
      const points = trail.geometry.attributes.position;
      const span = Math.min(d - days(MIN), facts[id].orbit![3] / 8);
      const earth = world("earth", d);
      for (let j = 0; j < points.count; j++) {
        const t = d - (span * j) / (points.count - 1);
        const p =
          id === "moon"
            ? vec(point(orbit("moon", t)))
                .multiplyScalar(lunarScale)
                .add(earth)
            : world(id, t);
        points.setXYZ(j, p.x, p.y, p.z);
      }
      points.needsUpdate = true;
      lastTrail = traceKey;
    }
    const target = track ? selected : new T.Vector3();
    const factor = Math.max(1, 1 / camera.aspect);
    const span = (linear ? 31 : 18.7) * Math.max(1, factor * 0.89);
    const desired = track
      ? new T.Vector3(0.35, 0.36, 1)
          .normalize()
          .multiplyScalar(r * (id === "saturn" ? 9 : 5.6) * factor)
      : mode === "Top down"
        ? new T.Vector3(0, span * 3.28, 0.001)
        : mode === "Ecliptic"
          ? new T.Vector3(0, span * 0.25, span * 3.38)
          : new T.Vector3(0.38, 1.38, 2.34).multiplyScalar(span);
    if (first) {
      camera.position
        .copy(selected)
        .add(new T.Vector3(0.25, 0.23, 1).multiplyScalar(4.5 * r * factor));
      control.target.copy(selected);
      first = false;
    }
    if (previous !== key) {
      previous = key;
      transition = mode === "Free" || reduce ? 1 : 0;
      startTarget.copy(control.target);
      startOffset.copy(camera.position).sub(startTarget);
      if (reduce && mode !== "Free") {
        control.target.copy(target);
        camera.position.copy(target).add(desired);
      }
      lastTarget.copy(target);
    }
    control.enablePan = !track;
    control.minDistance = track
      ? r * (id === "saturn" ? 2.7 : 1.38)
      : mode === "Free"
        ? 0.00002
        : radius("sun") * 1.3;
    if (transition < 1) {
      transition = Math.min(1, transition + dt * 0.83);
      const t = transition ** 2 * (3 - 2 * transition);
      control.target.lerpVectors(startTarget, target, t);
      const direction = startOffset
        .clone()
        .normalize()
        .lerp(desired.clone().normalize(), t)
        .normalize();
      const length =
        track && linear
          ? Math.exp(
              T.MathUtils.lerp(
                Math.log(startOffset.length()),
                Math.log(desired.length()),
                t,
              ),
            )
          : T.MathUtils.lerp(startOffset.length(), desired.length(), t);
      camera.position.copy(control.target).addScaledVector(direction, length);
    } else if (track) {
      camera.position.add(selected.clone().sub(lastTarget));
      control.target.copy(selected);
    }
    lastTarget.copy(target);
    control.update(dt);
    camera.updateMatrixWorld();
    zones.visible = layers.includes("Ecliptic grid");
    measure.visible = layers.includes("Measure line");
    if (measure.visible) {
      const attr = measure.geometry.attributes.position;
      [selected, world(other, d)].forEach((p, i) =>
        attr.setXYZ(i, p.x, p.y, p.z),
      );
      attr.needsUpdate = true;
      measure.frustumCulled = false;
    }
    const used: { x: number; y: number }[] = [];
    const ordered = [...entries].sort(
      (a, b) => Number(b.id === id) - Number(a.id === id),
    );
    for (const entry of ordered) {
      const { id: body, anchor, mesh, axis, arrow, path, tag, marks } = entry;
      const p = world(body, d),
        size = radius(body);
      anchor.position.copy(p);
      anchor.scale.setScalar(size);
      const period = facts[body].spin;
      const alias = clock.playing && Math.abs(clock.rate / period) > 3;
      // The lunar axle already includes the ascending node. Apply only
      // longitude relative to it, so precession cannot turn the far side in.
      mesh.rotation.y =
        body === "moon"
          ? lunarAngle(d) - lunarOrbit.node
          : alias
            ? 0
            : spinAngle(d, period);
      axis.visible = layers.includes("Spin axes");
      path.visible =
        body !== "sun" &&
        layers.includes(body === "moon" ? "Moon orbit" : "Orbits");
      if (body === "moon") path.position.copy(world("earth", d));
      path.material.opacity =
        (id === body ? 0.85 : 0.38) * Math.min(1, transition * 2);
      marks.forEach((m) => {
        m.visible =
          body !== "moon" && body !== "sun" && layers.includes("Apsides");
        m.scale.setScalar(linear ? 0.052 : 0.065);
      });
      arrow.visible = layers.includes("Velocity") && body !== "sun";
      if (arrow.visible) {
        const delta = vec(position(body, d + 0.001)).sub(
          vec(position(body, d - 0.001)),
        );
        arrow.position.copy(p);
        arrow.setLength(size + delta.length() * 31000, 0.14, 0.08);
        arrow.setDirection(delta.normalize());
      }
      const proj = p.clone().project(camera),
        x = ((1 + proj.x) * w) / 2,
        y = ((1 - proj.y) * h) / 2;
      const pixels = (size * h) / (camera.position.distanceTo(p) * 0.81);
      const visible =
        layers.includes("Names") &&
        transition > 0.48 &&
        Math.abs(proj.z) < 1 &&
        x > 16 &&
        x < w - 16 &&
        y > 50 &&
        y < h - 70;
      const ty = y - Math.max(12, pixels + 8);
      tag.hidden =
        !visible ||
        ty < 45 ||
        used.some((u) => Math.abs(u.x - x) < 58 && Math.abs(u.y - ty) < 24);
      if (!tag.hidden) {
        used.push({ x, y: ty });
        tag.style.left = x + "px";
        tag.style.top = ty + "px";
        tag.style.setProperty("--dot", y - ty + "px");
        tag.classList.toggle("target", body === id);
        tag.classList.toggle("pin", pixels < 3);
      }
    }
    render.render(scene, camera);
  }
  function visibility() {
    cancelAnimationFrame(raf);
    if (!document.hidden) {
      prior = performance.now();
      dirty = true;
      raf = requestAnimationFrame(frame);
    }
  }
  document.addEventListener("visibilitychange", visibility, { signal });
  visibility();
  return {
    reset() {
      previous = "";
      dirty = true;
    },
    refresh() {
      dirty = true;
    },
    zoom(f: number) {
      camera.position.sub(control.target).multiplyScalar(f).add(control.target);
      transition = 1;
      dirty = true;
    },
    dispose() {
      dead = true;
      abort.abort();
      cancelAnimationFrame(raf);
      control.dispose();
      scene.traverse((o) => {
        if (
          o instanceof T.Mesh ||
          o instanceof T.Line ||
          o instanceof T.Sprite
        ) {
          o.geometry.dispose();
          o.material.dispose();
        }
      });
      maps.forEach((t) => t.dispose());
      render.dispose();
      render.forceContextLoss();
      canvas.remove();
      entries.forEach((o) => o.tag.remove());
    },
  };
}
