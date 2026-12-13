import { Quaternion, Vector3 } from "three";
import {
  bodies,
  extra,
  isExtra,
  chapters,
  clamp,
  hit,
  inspection,
  matrix,
  markers,
  mix,
  newControl,
  positions,
  rotation,
  smooth,
  type Body,
  type Settings,
} from "./scene";
import { createRenderer } from "./renderer";

export function direct(
  canvas: HTMLCanvasElement,
  settings: Settings,
  independent: boolean,
  onLive: (v: boolean) => void,
) {
  const root = canvas.parentElement!,
    page = document.documentElement;
  const sections = chapters.map(([id]) => document.getElementById(id));
  const ctrl = Object.fromEntries(
    bodies.map((id) => [id, newControl()]),
  ) as Record<Body, ReturnType<typeof newControl>>;
  const abort = new AbortController(),
    signal = abort.signal;
  let lastInput = 0,
    raf = 0,
    dirty = true,
    prior = 0,
    time = 0,
    oldScroll = scrollY,
    bank = 0,
    chapter = -1,
    px = 0,
    py = 0,
    mx = 0,
    my = 0;
  let w = innerWidth,
    h = innerHeight,
    ratio = w / h,
    maxScroll = 1,
    layoutChanged = true,
    stops: number[] = [];
  let renderer: ReturnType<typeof createRenderer> | undefined;
  let shot = positions(0, ratio, 0, 0),
    tilt = new Quaternion(),
    drag: Body | undefined;
  let previous: Body | null = null,
    current: Body | null = null,
    panel = 0,
    sim = 0,
    enter = 0,
    switchTime = 0,
    zoom = 1,
    lastUpdate = 0;
  const marker = new Vector3();
  const touches = new Map<number, { x: number; y: number }>();
  let pinch = 0,
    originZoom = 1;
  let resizePending = false,
    dpr = 1,
    minDpr = 1,
    slow = 0,
    fast = 0,
    staticView = "",
    lastT = -1;
  const connection = (
    navigator as Navigator & { connection?: { saveData?: boolean } }
  ).connection;
  const hd = innerWidth > 850 && !connection?.saveData;
  const gl = canvas.getContext("webgl2", {
    alpha: false,
    antialias: false,
    depth: false,
    powerPreference: "high-performance",
  });
  function request() {
    lastInput = performance.now();
    dirty = true;
    if (!raf && !document.hidden) raf = requestAnimationFrame(tick);
  }
  function init() {
    if (!gl) return;
    try {
      renderer = createRenderer(gl, request);
    } catch (e) {
      console.warn("Static sky", e);
    }
    request();
  }
  function lost(e: Event) {
    e.preventDefault();
    renderer?.dispose();
    renderer = undefined;
    onLive(false);
    request();
  }
  canvas.addEventListener("webglcontextlost", lost, { signal });
  canvas.addEventListener("webglcontextrestored", init, { signal });
  function size() {
    canvas.width = Math.max(1, Math.round(w * dpr));
    canvas.height = Math.max(1, Math.round(h * dpr));
    root.dataset.quality =
      dpr < 0.83 ? "low" : dpr < 1 ? "medium" : dpr > 1.2 ? "ultra" : "high";
  }
  function measure() {
    if (w !== innerWidth || h !== innerHeight || !stops.length) {
      w = innerWidth;
      h = innerHeight;
      ratio = w / h;
      const pixelBudgetDpr = Math.sqrt(2800000 / (w * h));
      minDpr = Math.min(1, pixelBudgetDpr);
      dpr = Math.max(minDpr, Math.min(devicePixelRatio, 1.65, pixelBudgetDpr));
      size();
    }
    stops = sections.map((s) =>
      s ? s.getBoundingClientRect().top + scrollY : 0,
    );
    maxScroll = Math.max(1, document.body.scrollHeight - h);
    layoutChanged = true;
    request();
  }
  function timeline() {
    if (independent) return 0;
    const i = Math.max(
      0,
      stops.findLastIndex((top) => top <= scrollY + 1),
    );
    const p =
      i === stops.length - 1
        ? 0
        : clamp((scrollY - stops[i]) / Math.max(1, stops[i + 1] - stops[i]));
    const t = i + p;
    const changed = i !== chapter || layoutChanged;
    if (changed) {
      chapter = i;
      root.dataset.chapter = chapters[i][0];
      const mark = markers.findLastIndex((k) => k <= i);
      root.querySelectorAll(".rail a").forEach((node, n) => {
        if (n === mark) node.setAttribute("aria-current", "step");
        else node.removeAttribute("aria-current");
      });
      const links = root.querySelectorAll<HTMLElement>(".navdock a");
      const active =
        i > 8 || i === 5
          ? null
          : Array.from(links)
              .reverse()
              .find((a) => Number(a.dataset.index) <= i);
      links.forEach((a) =>
        a === active
          ? a.setAttribute("aria-current", "location")
          : a.removeAttribute("aria-current"),
      );
    }
    const link =
      changed && root.querySelector<HTMLElement>(".navdock [aria-current]");
    if (link) {
      link.parentElement!.style.setProperty("--left", link.offsetLeft + "px");
      link.parentElement!.style.setProperty("--width", link.offsetWidth + "px");
    }
    if (t !== lastT || changed || settings.reduce) {
      root.classList.toggle("compact", scrollY > 70);
      root.style.setProperty(
        "--travel",
        String(settings.reduce ? 0 : smooth(t, 0, 0.61)),
      );
      root.style.setProperty("--progress", String(scrollY / maxScroll));
      lastT = t;
    }
    layoutChanged = false;
    // Preserve the original keyframe domain after closing the gap after Events.
    const frame = t <= 4 ? t : t < 5 ? 4 + (t - 4) * 2 : t + 1;
    return settings.reduce ? Math.round(frame) : frame;
  }
  function pick(x: number, y: number) {
    if (!renderer) return;
    for (const id of bodies)
      if (hit(id, shot[id], (x - w * 0.5) / h, 0.5 - y / h, tilt)) return id;
  }
  function free(e: PointerEvent) {
    return (
      e.target instanceof Element &&
      !e.target.closest(
        "[data-ui],button,a,input,select,summary,label,.reading,h1,h2,h3,p,figure,.spacecraft,dialog:not(.viewer)",
      )
    );
  }
  function distance() {
    const [a, b] = Array.from(touches.values());
    return Math.hypot(a.x - b.x, a.y - b.y);
  }
  function down(e: PointerEvent) {
    if (settings.simulation || !free(e) || e.button !== 0 || !renderer) return;
    const id = pick(e.clientX, e.clientY);
    if (!settings.body && !id) return;
    if (touches.size && !settings.body) return;
    if (e.pointerType === "mouse") e.preventDefault();
    touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (touches.size === 2) {
      pinch = distance();
      originZoom = settings.zoom;
      return;
    }
    drag = id || settings.body || undefined;
    if (!drag) return;
    ctrl[drag].reset = false;
    ctrl[drag].velocity.setScalar(0);
    lastUpdate = performance.now();
    (e.target as Element).setPointerCapture(e.pointerId);
    root.dataset.drag = "active";
    request();
  }
  function turn(id: Body, dx: number, dy: number, orbit: boolean) {
    const c = ctrl[id];
    if (id === "hole" || orbit) {
      c.orbitX += dx;
      c.orbitY = clamp(c.orbitY + dy, -1.25, 1.25);
    } else c.drag.premultiply(rotation(dy, dx)).normalize();
  }
  const cursor = root.querySelector<HTMLElement>(".reticle")!;
  function move(e: PointerEvent) {
    const x = e.clientX,
      y = e.clientY;
    if (cursor && drag && !cursor.hidden)
      cursor.style.transform = "translate3d(" + x + "px," + y + "px,0)";
    if (settings.simulation && !touches.size) return;
    const old = touches.get(e.pointerId);
    if (old) {
      touches.set(e.pointerId, { x, y });
      if (touches.size > 1) {
        settings.zoom = clamp(
          (originZoom * distance()) / Math.max(1, pinch),
          0.65,
          2.35,
        );
        request();
        return;
      }
      if (drag) {
        const now = performance.now(),
          dt = clamp((now - lastUpdate) / 1000, 0.006, 0.08);
        lastUpdate = now;
        const s = 1 / (h * clamp(shot[drag][2], 0.16, 0.74));
        const dx = clamp((x - old.x) * s, -0.48, 0.48),
          dy = clamp((y - old.y) * s, -0.48, 0.48);
        turn(drag, dx, dy, settings.orbit);
        ctrl[drag].velocity
          .lerp(new Vector3(dx / dt, dy / dt, 0), 1 - Math.exp(-48 * dt))
          .clampLength(0, 2.2);
        request();
        return;
      }
    }
    if (e.pointerType !== "mouse" || settings.reduce) {
      hide();
      return;
    }
    mx = (x / w) * 2 - 1;
    my = 1 - (y / h) * 2;
    const id = free(e) && pick(x, y);
    root.dataset.hover = id || "";
    if (cursor) {
      cursor.hidden = !id || !!settings.body;
      cursor.style.transform = "translate3d(" + x + "px," + y + "px,0)";
    }
    const button =
      e.target instanceof Element &&
      e.target.closest<HTMLElement>(".glass,.navdock,.cta");
    if (button) {
      const r = button.getBoundingClientRect();
      button.style.setProperty("--mx", x - r.left + "px");
      button.style.setProperty("--my", y - r.top + "px");
      button.style.setProperty(
        "--pull",
        ((x - r.left) / r.width - 0.5) * 7 + "px",
      );
    }
    request();
  }
  function release(e?: PointerEvent) {
    if (e) touches.delete(e.pointerId);
    else touches.clear();
    if (touches.size) return;
    if (drag && (settings.reduce || performance.now() - lastUpdate > 100))
      ctrl[drag].velocity.setScalar(0);
    drag = undefined;
    delete root.dataset.drag;
    request();
  }
  function hideCursor() {
    if (cursor) cursor.hidden = true;
    delete root.dataset.hover;
    mx = my = 0;
  }
  function hide() {
    hideCursor();
    request();
  }
  window.addEventListener("pointermove", move, { signal });
  window.addEventListener("pointerdown", down, { signal });
  window.addEventListener("pointerup", release, { signal });
  window.addEventListener("pointercancel", release, { signal });
  window.addEventListener(
    "blur",
    () => {
      release();
      hide();
    },
    { signal },
  );
  document.documentElement.addEventListener("pointerleave", hide, { signal });
  window.addEventListener(
    "wheel",
    (e) => {
      if (settings.body && !settings.simulation && renderer && freeWheel(e)) {
        e.preventDefault();
        settings.zoom = clamp(
          settings.zoom * Math.exp(-e.deltaY * 0.001),
          0.65,
          2.35,
        );
        request();
      }
    },
    { passive: false, signal },
  );
  function freeWheel(e: WheelEvent) {
    return (
      e.target instanceof Element &&
      !e.target.closest("[data-ui],.facts,.tools,select,input")
    );
  }
  window.addEventListener(
    "scroll",
    () => {
      hide();
      if (drag && !settings.body) release();
    },
    { passive: true, signal },
  );
  window.addEventListener("resize", measure, { signal });
  document.addEventListener(
    "visibilitychange",
    () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
        raf = 0;
        prior = 0;
      } else request();
    },
    { signal },
  );
  const layout = new ResizeObserver(measure);
  sections.forEach((s) => {
    if (s) layout.observe(s);
  });
  function tick(now: number) {
    raf = 0;
    const elapsed = prior ? (now - prior) / 1000 : 0,
      dt = clamp(elapsed, 0.001, 0.064);
    // Once the view settles, avoid full refresh-rate draws for very slow drift.
    const idle = now - lastInput > 1450 && !drag && current === settings.body;
    if ((!dirty && idle && elapsed < 0.06) || renderer?.busy()) {
      raf = requestAnimationFrame(tick);
      return;
    }
    prior = now;
    const reduced = settings.reduce,
      amount = reduced ? 1 : 1 - Math.exp(-9 * dt);
    // Keep the viewer's crisp limb at its native floor. Allow the original
    // journey's lower budget while motion is slow on software renderers.
    const floor = settings.body || reduced ? minDpr : Math.min(minDpr, 0.6);
    if (dpr < floor) {
      dpr = floor;
      resizePending = true;
    }
    if (resizePending) {
      size();
      resizePending = false;
    }
    const t = timeline(),
      active = settings.body;
    panel = mix(panel, active && settings.reading ? 1 : 0, amount);
    sim = mix(
      sim,
      active && settings.simulation ? 1 : 0,
      reduced ? 1 : 1 - Math.exp(-4 * dt),
    );
    if (sim > 0.998 && settings.simulation && !dirty) return;
    if (active !== previous) {
      if (active) renderer?.preview(active);
      previous = active;
      if (drag) release();
      hideCursor();
      marker.setScalar(0);
      if (!current || !active) {
        enter = active && independent ? 1 : enter;
        switchTime = 1;
      } else
        switchTime =
          active === current
            ? Math.max(0.5, 1 - switchTime)
            : switchTime < 0.5
              ? switchTime
              : 1 - switchTime;
    }
    const target = active || current;
    if (active && current && current !== active && !reduced && renderer) {
      // The changeover occurs at the dark midpoint of the pullback.
      switchTime = Math.min(0.5, switchTime + dt * 1.95);
      if (switchTime >= 0.5 && renderer.prepare(active, false))
        current = active;
    } else if (active) {
      current = active;
      switchTime = reduced ? 1 : Math.min(1, switchTime + dt * 1.95);
    }
    enter = mix(enter, active ? 1 : 0, amount);
    if (enter < 0.002 && !active) {
      enter = 0;
      current = null;
    }
    if (enter > 0.998 && active) enter = 1;
    const view = current || target;
    const state =
      active ||
      (t < 0.46
        ? "hero"
        : t < 1.55
          ? "earth"
          : t < 2.64
            ? "moon"
            : t > 3.6 && t < 4.58
              ? "saturn"
              : t > 11.5 && t < 12.7
                ? "hole"
                : "sky");
    if (state !== staticView) {
      if (active && isExtra(active))
        root.style.setProperty(
          "--still",
          'url("/odyssey/atlas/' + active + '-1024.webp")',
        );
      root.dataset.poster = state;
      staticView = state;
    }
    if (reduced) {
      hideCursor();
    }
    if (!renderer) return;
    zoom = mix(zoom, settings.zoom, amount);
    bank = mix(
      bank,
      reduced ? 0 : clamp((scrollY - oldScroll) / h, -0.12, 0.12),
      amount,
    );
    oldScroll = scrollY;
    const move = 1 - Math.exp(-12 * dt);
    if (!drag) {
      px = reduced ? 0 : mix(px, mx, move);
      py = reduced ? 0 : mix(py, my, move);
    }
    if (!reduced) time += dt;
    shot = positions(t, ratio, px, py);
    let loading = false,
      moving = false;
    const hdReady = hd && (time > 0.38 || reduced);
    for (const id of bodies) {
      const disc = shot[id],
        c = ctrl[id];
      if (view) {
        if (view === id) {
          const focus = inspection(id, ratio);
          const stacked = w < 850 && ratio < 1.35;
          focus[0] -= stacked ? 0 : panel * ratio * 0.21;
          focus[1] += stacked ? panel * (h < 650 ? 0.162 : 0.194) : 0;
          if (stacked && h < 650) focus[2] *= 0.85;
          focus[2] *= 1 - panel * (stacked ? 0.46 : 0.16);
          focus[2] *= 1 - smooth(sim);
          focus[0] += 0.09 * Math.sin(switchTime * 2 * Math.PI);
          const weight = smooth(enter);
          disc[0] = mix(disc[0], focus[0], weight);
          disc[1] = mix(disc[1], focus[1], weight);
          disc[2] = mix(
            disc[2],
            focus[2] * zoom * smooth(Math.abs(switchTime * 2 - 1)),
            weight,
          );
        } else disc[2] *= 1 - smooth(enter);
      }
      // The crescent in the opening occupies only a few dozen pixels.
      // Stream the 4K lunar surface on approach, not during initial load.
      if (
        disc[2] > 0.0001 &&
        !renderer.prepare(id, hdReady && disc[2] > 0.065)
      ) {
        if (id === "moon" && t < 1 && !view) disc[2] = 0;
        else loading = true;
      }
      if (settings.action && active === id) {
        const { kind, x, y } = settings.action;
        c.velocity.setScalar(0);
        if (kind === "reset") {
          c.reset = true;
          marker.setScalar(0);
        } else if (kind === "focus") {
          marker.set(
            Math.cos(y) * Math.sin(x),
            Math.sin(y),
            Math.cos(y) * Math.cos(x),
          );
          c.orbitX = c.orbitY = 0;
          c.ambient = 0;
          c.drag.copy(rotation(y, -x).multiply(rotation(0.15, -1.25).invert()));
        } else turn(id, x, y, settings.orbit);
        settings.action = undefined;
      }
      if (c.reset) {
        c.drag.slerp(new Quaternion(), amount);
        c.orbitX *= 1 - amount;
        c.orbitY *= 1 - amount;
        c.ambient *= 1 - amount;
        if (
          Math.abs(c.orbitX) +
            Math.abs(c.orbitY) +
            Math.abs(c.ambient) +
            c.drag.angleTo(new Quaternion()) <
          0.001
        )
          c.reset = false;
        moving = true;
      } else if (!reduced && drag !== id && disc[2]) {
        const drift = active
          ? (settings.spin ?? 1) *
            (id === "venus" ? -0.022 : id === "jupiter" ? 0.061 : 0.032)
          : id === "earth"
            ? 0.0025
            : 0.005;
        c.ambient += dt * drift;
        if (c.velocity.lengthSq() > 0.00001) {
          turn(id, c.velocity.x * dt, c.velocity.y * dt, settings.orbit);
          c.velocity.multiplyScalar(
            Math.exp(-dt * (id === "saturn" ? 5.3 : 4.6)),
          );
          moving = true;
        }
      }
    }
    if (active && !connection?.saveData && switchTime === 1)
      renderer.preview(bodies[(bodies.indexOf(active) + 1) % bodies.length]);
    if (loading) {
      onLive(false);
      return;
    }
    if (t > 2.3 && t < 3.6) renderer.prepare("saturn", false);
    if (t > 10) renderer.prepare("hole", false);
    const dawn = (1 - smooth(t, 0.24, 0.99)) * (1 - enter);
    const e = ctrl.earth,
      m = ctrl.moon,
      s = ctrl.saturn,
      b = ctrl.hole;
    const object = (c: typeof e, q: Quaternion) =>
      rotation(py * 0.049 + c.orbitY, px * 0.11 + c.orbitX)
        .multiply(c.drag)
        .multiply(q)
        .multiply(rotation(0, c.ambient));
    const earthPose = rotation(0.15, -1.25)
      .slerp(rotation(-0.055, -1.34, -0.14), dawn)
      .multiply(rotation(0, 0.44 * smooth(t, 1, 2) * (1 - enter)));
    const eRot = object(e, earthPose);
    const mRot = object(
      m,
      rotation(0.1, -1.52 + smooth(t, 1, 2) * 0.38 * (1 - enter), -0.17),
    );
    const ringAngle = mix(
      0.015 +
        0.34 * smooth(t, 3.6, 4.16) -
        0.46 * smooth(t, 4.2, 4.8) +
        0.45 * smooth(t, 5, 6),
      0.34,
      enter,
    );
    tilt = object(
      s,
      rotation(
        ringAngle,
        0,
        mix(-0.32, 0.31, smooth(t, 4, 6)) * (1 - enter) - 0.24 * enter,
      ),
    );
    const phase = active === "moon" ? settings.phase : 0;
    const lamp = new Vector3(
      -0.88,
      0.42,
      (1 - enter) * (smooth(t, 0, 2) * 0.78 - 0.46) + 0.23 * enter,
    )
      .normalize()
      .applyQuaternion(rotation(m.orbitY, m.orbitX + phase));
    const solar = new Vector3(
      mix(-0.9, 0.15, dawn),
      mix(0.46, 0.87, dawn),
      mix(0.23, -0.84, dawn),
    )
      .normalize()
      .applyQuaternion(rotation(e.orbitY, e.orbitX));
    const panX = active ? ctrl[active].orbitX : 0;
    const id = view || "earth",
      c = ctrl[id];
    const world = isExtra(id) ? extra.indexOf(id) + 1 : 0;
    const pose = object(
      c,
      rotation(
        0,
        0,
        [0, -0.126, 0, 0.046, -0.44, -0.055, -1.706, -0.494][world],
      ).multiply(rotation(0, id === "jupiter" ? 0.64 : 0)),
    );
    const axis =
      id === "earth"
        ? eRot
        : id === "moon"
          ? mRot
          : id === "saturn"
            ? tilt
            : pose;
    const alight = new Vector3(-0.76, 0.38, id === "mercury" ? 0.25 : 0.64)
      .normalize()
      .applyQuaternion(rotation(c.orbitY, c.orbitX));
    renderer.draw({
      world,
      atlasRotation: matrix(pose.clone()),
      atlasLight: alight.toArray(),
      atlas: world ? shot[id] : [0, 0, 0],
      surfaceMode: settings.surface ? 1 : 0,
      hideRings: active === "saturn" && settings.rings === false ? 1 : 0,
      showAxis: active && settings.axes ? 1 : 0,
      subject: shot[id],
      axisPole: new Vector3(0, 1, 0).applyQuaternion(axis).toArray(),
      marker: marker.toArray(),
      resolution: [canvas.width, canvas.height],
      earth: shot.earth,
      moon: shot.moon,
      saturn: shot.saturn,
      hole: shot.hole,
      clockTime: time,
      pointer: [px, py],
      pan: [0.036 * t + panX * 0.07, 0.018 * t],
      roll: bank * 0.065 + 0.032 * Math.sin(t * 1.8),
      dawn,
      gasLight:
        mix(mix(-0.74, 0.36, smooth(t, 3.48, 4.15)), 0.36, enter) +
        Math.sin(s.orbitX) * 0.7,
      light: lamp.toArray(),
      sun: solar.toArray(),
      eRot: matrix(eRot),
      mRot: matrix(mRot),
      sRot: matrix(tilt.clone()),
      quality: dpr > 0.8 ? 1 : 0,
      focal: mix(2.15, 1.67, dawn),
      eclipse:
        smooth(t, 12.44, 12.72) * (1 - smooth(t, 12.79, 13)) * (1 - enter),
      lensTilt:
        Math.sin(b.orbitX) * 0.61 + b.orbitY * 0.4 + py * 0.16 + px * 0.11,
      mist: (smooth(t, 9.75, 11) - smooth(t, 11.3, 12.1)) * (1 - enter),
      dim:
        Math.max(
          0.48 * (smooth(t, 6, 7) - smooth(t, 9, 11)),
          smooth(t, 12.25, 12.83),
        ) *
        (1 - enter),
      focus: smooth(t, 12.78, 13) * (1 - enter),
    });
    onLive(true);
    // Only sample consecutive frames. Hysteresis prevents quality oscillations.
    if (elapsed > 0.001 && elapsed < 0.6 && !reduced && !idle) {
      slow = elapsed > 0.029 ? slow + 1 : Math.max(0, slow - 1);
      fast = elapsed < 0.019 ? fast + 1 : 0;
      if (slow >= 14 && dpr > floor) {
        dpr = Math.max(floor, dpr * 0.78);
        resizePending = true;
        slow = fast = 0;
      }
      if (
        fast > 240 &&
        dpr < Math.min(1.45, devicePixelRatio, Math.sqrt(2500000 / (w * h)))
      ) {
        dpr *= 1.09;
        resizePending = true;
        fast = 0;
      }
    }
    dirty = false;
    if (
      (!reduced &&
        (!idle || view || Object.values(shot).some((d) => d[2] > 0))) ||
      (settings.simulation && sim < 0.998 && !reduced) ||
      moving ||
      resizePending
    )
      raf = requestAnimationFrame(tick);
  }
  measure();
  init();
  return {
    request,
    dispose() {
      abort.abort();
      layout.disconnect();
      cancelAnimationFrame(raf);
      renderer?.dispose();
      page.classList.remove("reduced");
    },
  };
}
