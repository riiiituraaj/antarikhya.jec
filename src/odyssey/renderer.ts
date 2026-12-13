import { fragment, vertex } from "./shaders";
import { isExtra, type Extra, type Body } from "./scene";

// One seeded atlas, sampled at two different depths and scales.
function starAtlas() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 2048;
  const pen = canvas.getContext("2d")!;
  pen.fillStyle = "black";
  pen.fillRect(0, 0, 2048, 2048);
  let seed = 7419;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  for (let i = 0; i < 5200; i++) {
    const x = rand() * 2048,
      y = rand() * 2048,
      k = Math.pow(rand(), 6);
    const tint = rand() < 0.12 ? "255,208,170" : "188,213,255";
    const radius = 0.43 + k * 0.94;
    pen.fillStyle = "rgba(" + tint + "," + (0.36 + k * 0.64) + ")";
    pen.beginPath();
    pen.arc(x, y, radius, 0, 2 * Math.PI);
    pen.fill();
    if (k > 0.78) {
      const size = k > 0.98 ? 15 : 5;
      const glow = pen.createRadialGradient(x, y, 0, x, y, size);
      glow.addColorStop(0, "rgba(" + tint + ",.68)");
      glow.addColorStop(0.3, "rgba(" + tint + ",.12)");
      glow.addColorStop(1, "rgba(" + tint + ",0)");
      pen.fillStyle = glow;
      pen.fillRect(x - size, y - size, size * 2, size * 2);
    }
  }
  return canvas;
}
export function createRenderer(
  gl: WebGL2RenderingContext,
  refresh: () => void,
) {
  // Keep the seven additional materials out of the opening GPU program.
  // Both variants use the same texture slots and rendering context.
  function compile(atlas: boolean) {
    const program = gl.createProgram()!;
    for (const [kind, src] of [
      [gl.VERTEX_SHADER, vertex],
      [
        gl.FRAGMENT_SHADER,
        atlas
          ? fragment.replace(
              "#version 300 es",
              "#version 300 es\n#define ATLAS",
            )
          : fragment,
      ],
    ] as const) {
      const shader = gl.createShader(kind)!;
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS))
        throw Error(gl.getShaderInfoLog(shader) || "Shader error");
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS))
      throw Error(gl.getProgramInfoLog(program) || "Link error");
    return program;
  }
  const journey = compile(false);
  let expanded: WebGLProgram | undefined;
  let program = journey;
  gl.useProgram(program);
  const slots = [
    "dayMap",
    "nightMap",
    "cloudMap",
    "normalMap",
    "lunarMap",
    "gasMap",
    "ringMap",
    "skyMap",
    "stars",
    "veil",
    "atlasMap",
  ];
  const textures = slots.map(() => gl.createTexture()!);
  const aniso = gl.getExtension("EXT_texture_filter_anisotropic");
  const maxSamples = aniso
    ? Math.min(4, gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT))
    : 1;
  const maxSize = gl.getParameter(gl.MAX_TEXTURE_SIZE);
  let samples = maxSamples;
  const loaded = new Set<number>(),
    pending = new Set<string>();
  let stopped = false;
  function bind(i: number) {
    gl.activeTexture(gl.TEXTURE0 + i);
    gl.bindTexture(gl.TEXTURE_2D, textures[i]);
  }
  function upload(i: number, img: TexImageSource) {
    bind(i);
    // Keep photographic maps in sRGB storage. Cloud and normal channels
    // represent data and must bypass the transfer function.
    const color = [0, 1, 4, 5, 6, 10].includes(i);
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      color ? gl.SRGB8_ALPHA8 : gl.RGBA,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      img,
    );
    gl.generateMipmap(gl.TEXTURE_2D);
    loaded.add(i);
    refresh();
  }
  slots.forEach((name, i) => {
    bind(i);
    gl.uniform1i(gl.getUniformLocation(program, name), i);
    gl.texParameteri(
      gl.TEXTURE_2D,
      gl.TEXTURE_WRAP_T,
      i >= 7 && i < 10 ? gl.REPEAT : gl.CLAMP_TO_EDGE,
    );
    gl.texParameteri(
      gl.TEXTURE_2D,
      gl.TEXTURE_MIN_FILTER,
      gl.LINEAR_MIPMAP_LINEAR,
    );
    if (aniso && i < 7)
      gl.texParameterf(
        gl.TEXTURE_2D,
        aniso.TEXTURE_MAX_ANISOTROPY_EXT,
        maxSamples,
      );
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA,
      1,
      1,
      0,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      new Uint8Array([10, 10, 22, 255]),
    );
  });
  upload(8, starAtlas());
  const small = [
    "earth/earth_day_2k",
    "earth/earth_night_2k",
    "earth/clouds_2k",
    "earth/earth_normal_2k",
    "moon/moon_2k",
    "saturn/saturn_2k",
    "saturn/saturn_ring_2k",
    "/odyssey/milkyway",
    "",
    "sky/nebula-field",
  ];
  const large = [
    "/odyssey/earth_day",
    "/odyssey/earth_night",
    "/odyssey/clouds",
    "",
    "moon/moon_4k",
  ];
  function load(i: number, high = false) {
    const file = (high ? large : small)[i];
    if (!file || pending.has(file)) return;
    pending.add(file);
    const img = new Image();
    img.decoding = "async";
    if (high) img.fetchPriority = "low";
    img.onload = () => {
      if (!stopped) upload(i, img);
    };
    img.src = (file.startsWith("/") ? "" : "/textures/") + file + ".webp";
  }
  const required = {
    earth: [0, 1, 2, 3],
    moon: [4],
    saturn: [5, 6],
    hole: [7, 9],
  };
  // A single resident slot bounds GPU memory across atlas selections.
  const maps = new Map<string, HTMLImageElement>();
  let resident = "",
    desired = "";
  function stream(id: Extra, width: number) {
    const key = id + "-" + width;
    if (!maps.has(key)) {
      const image = new Image();
      image.decoding = "async";
      if (width > 1024) image.fetchPriority = "low";
      image.onload = () => {
        if (!stopped) refresh();
      };
      image.src = "/odyssey/atlas/" + key + ".webp";
      maps.set(key, image);
    }
    const img = maps.get(key)!;
    if (!img.naturalWidth || !img.complete) return false;
    maps.delete(key);
    maps.set(key, img);
    if (resident !== key && desired === id) {
      upload(10, img);
      resident = key;
    }
    while (maps.size > 5) maps.delete(maps.keys().next().value!);
    return true;
  }
  function prepare(id: Body, high: boolean) {
    if (isExtra(id)) {
      if (id === "venus") load(2);
      desired = id;
      const width =
        high && id !== "uranus" && id !== "neptune" && maxSize >= 4096
          ? 4096
          : 2048;
      if (resident === id + "-" + width) return true;
      if (!resident.startsWith(id + "-") && !stream(id, 1024)) return false;
      stream(id, width);
      return true;
    }
    for (const i of required[id]) {
      load(i);
      if (high && loaded.has(i)) load(i, true);
    }
    return required[id].every((i) => loaded.has(i));
  }
  load(7);
  load(9);
  // Don't enqueue stale pointer positions on GPU-bound devices.
  let fence: WebGLSync | null = null;
  function busy() {
    if (!fence) return false;
    if (gl.clientWaitSync(fence, 0, 0) === gl.TIMEOUT_EXPIRED) return true;
    gl.deleteSync(fence);
    fence = null;
    return false;
  }
  const uniforms = new Map<string, WebGLUniformLocation | null>();
  function draw(frame: Record<string, number | number[]>) {
    const next = frame.world ? (expanded ??= compile(true)) : journey;
    if (next !== program) {
      program = next;
      gl.useProgram(program);
      uniforms.clear();
      slots.forEach((name, i) =>
        gl.uniform1i(gl.getUniformLocation(program, name), i),
      );
    }
    const target = frame.quality ? maxSamples : 1;
    if (aniso && samples !== target) {
      samples = target;
      for (let i = 0; i < 7; i++) {
        bind(i);
        gl.texParameterf(
          gl.TEXTURE_2D,
          aniso.TEXTURE_MAX_ANISOTROPY_EXT,
          target,
        );
      }
    }
    gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
    for (const key in frame) {
      if (!uniforms.has(key))
        uniforms.set(key, gl.getUniformLocation(program, key));
      const loc = uniforms.get(key)!,
        value = frame[key];
      if (typeof value === "number") gl.uniform1f(loc, value);
      else if (value.length === 9) gl.uniformMatrix3fv(loc, false, value);
      else if (value.length === 3) gl.uniform3fv(loc, value);
      else gl.uniform2fv(loc, value);
    }
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    fence = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
  }
  return {
    busy,
    preview(id: Body) {
      if (isExtra(id) && desired !== id) stream(id, 1024);
    },
    draw,
    prepare,
    dispose() {
      stopped = true;
      maps.clear();
      gl.deleteSync(fence);
      textures.forEach((t) => gl.deleteTexture(t));
      gl.deleteProgram(journey);
      if (expanded) gl.deleteProgram(expanded);
    },
  };
}
