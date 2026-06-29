/*
 * Interactive WebGL fluid distortion layer.
 *
 * The simulation structure follows the public MIT-licensed WebGL fluid
 * simulation work by Pavel Dobryakov, adapted into a site-specific overlay
 * with window-level pointer input and a solid white display pass.
 *
 * Copyright (c) 2017 Pavel Dobryakov
 * MIT License: https://github.com/PavelDoGreat/WebGL-Fluid-Simulation
 */

type GL = WebGLRenderingContext | WebGL2RenderingContext;

type FluidColor = [number, number, number];

type ProgramInfo = {
  program: WebGLProgram;
  uniforms: Record<string, WebGLUniformLocation | null>;
};

type FramebufferObject = {
  framebuffer: WebGLFramebuffer;
  height: number;
  texelSizeX: number;
  texelSizeY: number;
  texture: WebGLTexture;
  width: number;
};

type DoubleFramebufferObject = {
  read: FramebufferObject;
  swap: () => void;
  write: FramebufferObject;
};

type TextureFormat = {
  filter: number;
  format: number;
  internalFormat: number;
  type: number;
};

type PendingSplat = {
  cap: boolean;
  deltaX: number;
  deltaY: number;
  dye: boolean;
  intensity: number;
  radiusScale: number;
  x: number;
  y: number;
};

export type FluidReactiveZone = {
  bottom: number;
  color: FluidColor;
  left: number;
  right: number;
  top: number;
};

export type FluidExclusionZone = {
  bottom: number;
  left: number;
  right: number;
  top: number;
};

type FluidDebugState = {
  active: boolean;
  exclusionZoneCount: number;
  frameCount: number;
  lastError: string | null;
  lastIntensity: number;
  lastSplatAt: number;
  pendingSplats: number;
  reactiveZoneCount: number;
  splatCount: number;
};

declare global {
  interface Window {
    __dreamFluidDebug?: FluidDebugState;
  }
}

export type FluidDistortionOptions = {
  densityDissipation?: number;
  dyeErosion?: number;
  dyeResolution?: number;
  dyeVelocityScale?: number;
  maxDevicePixelRatio?: number;
  pressure?: number;
  pressureIterations?: number;
  qualityScale?: number;
  simResolution?: number;
  splatForce?: number;
  splatRadius?: number;
  velocityDissipation?: number;
  vorticity?: number;
};

export type FluidDistortionController = {
  destroy: () => void;
  pause: () => void;
  resize: () => void;
  resume: () => void;
  push: (x: number, y: number, deltaX: number, deltaY: number, intensity?: number) => void;
  setExclusionZones: (zones: FluidExclusionZone[]) => void;
  setReactiveZones: (zones: FluidReactiveZone[]) => void;
  splat: (
    x: number,
    y: number,
    deltaX: number,
    deltaY: number,
    intensity?: number,
    radiusScale?: number,
    cap?: boolean,
  ) => void;
};

const BASE_VERTEX_SHADER = `
precision highp float;

attribute vec2 aPosition;
varying vec2 vUv;
varying vec2 vL;
varying vec2 vR;
varying vec2 vT;
varying vec2 vB;
uniform vec2 texelSize;

void main () {
  vUv = aPosition * 0.5 + 0.5;
  vL = vUv - vec2(texelSize.x, 0.0);
  vR = vUv + vec2(texelSize.x, 0.0);
  vT = vUv + vec2(0.0, texelSize.y);
  vB = vUv - vec2(0.0, texelSize.y);
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;

const CLEAR_SHADER = `
precision mediump float;
precision mediump sampler2D;

varying vec2 vUv;
uniform sampler2D uTexture;
uniform float value;

void main () {
  gl_FragColor = value * texture2D(uTexture, vUv);
}
`;

const SPLAT_SHADER = `
precision highp float;
precision highp sampler2D;

varying vec2 vUv;
uniform sampler2D uTarget;
uniform float aspectRatio;
uniform vec3 color;
uniform vec2 point;
uniform float radius;

void main () {
  vec2 p = vUv - point.xy;
  p.x *= aspectRatio;
  vec3 splat = exp(-dot(p, p) / max(radius, 0.000001)) * color;
  vec3 base = texture2D(uTarget, vUv).xyz;
  gl_FragColor = vec4(base + splat, 1.0);
}
`;

const DYE_SPLAT_SHADER = `
precision highp float;
precision highp sampler2D;

varying vec2 vUv;
uniform sampler2D uTarget;
uniform float aspectRatio;
uniform vec3 color;
uniform vec2 point;
uniform float radius;

void main () {
  vec2 p = vUv - point.xy;
  p.x *= aspectRatio;
  vec3 splat = exp(-dot(p, p) / max(radius, 0.000001)) * color;
  vec3 base = texture2D(uTarget, vUv).xyz;
  gl_FragColor = vec4(min(base + splat, vec3(0.72)), 1.0);
}
`;

const ADVECTION_SHADER = `
precision highp float;
precision highp sampler2D;

varying vec2 vUv;
uniform sampler2D uVelocity;
uniform sampler2D uSource;
uniform vec2 velocityTexelSize;
uniform vec2 sourceTexelSize;
uniform float dt;
uniform float dissipation;
uniform float erosion;
uniform float velocityScale;

vec4 bilerp (sampler2D sam, vec2 uv, vec2 tsize) {
  vec2 st = uv / tsize - 0.5;
  vec2 iuv = floor(st);
  vec2 fuv = fract(st);

  vec4 a = texture2D(sam, (iuv + vec2(0.5, 0.5)) * tsize);
  vec4 b = texture2D(sam, (iuv + vec2(1.5, 0.5)) * tsize);
  vec4 c = texture2D(sam, (iuv + vec2(0.5, 1.5)) * tsize);
  vec4 d = texture2D(sam, (iuv + vec2(1.5, 1.5)) * tsize);

  return mix(mix(a, b, fuv.x), mix(c, d, fuv.x), fuv.y);
}

void main () {
  vec2 velocity = bilerp(uVelocity, vUv, velocityTexelSize).xy * velocityScale;
  vec2 coord = vUv - dt * velocity * velocityTexelSize;
  vec4 result = bilerp(uSource, coord, sourceTexelSize);
  float decay = 1.0 + dissipation * dt;
  result = result / decay;
  result.rgb = max(result.rgb - erosion * dt, vec3(0.0));
  gl_FragColor = result;
}
`;

const DIVERGENCE_SHADER = `
precision mediump float;
precision mediump sampler2D;

varying highp vec2 vUv;
varying highp vec2 vL;
varying highp vec2 vR;
varying highp vec2 vT;
varying highp vec2 vB;
uniform sampler2D uVelocity;

void main () {
  float L = texture2D(uVelocity, vL).x;
  float R = texture2D(uVelocity, vR).x;
  float T = texture2D(uVelocity, vT).y;
  float B = texture2D(uVelocity, vB).y;
  vec2 C = texture2D(uVelocity, vUv).xy;

  if (vL.x < 0.0) { L = -C.x; }
  if (vR.x > 1.0) { R = -C.x; }
  if (vT.y > 1.0) { T = -C.y; }
  if (vB.y < 0.0) { B = -C.y; }

  float div = 0.5 * (R - L + T - B);
  gl_FragColor = vec4(div, 0.0, 0.0, 1.0);
}
`;

const CURL_SHADER = `
precision mediump float;
precision mediump sampler2D;

varying highp vec2 vL;
varying highp vec2 vR;
varying highp vec2 vT;
varying highp vec2 vB;
uniform sampler2D uVelocity;

void main () {
  float L = texture2D(uVelocity, vL).y;
  float R = texture2D(uVelocity, vR).y;
  float T = texture2D(uVelocity, vT).x;
  float B = texture2D(uVelocity, vB).x;
  float vorticity = R - L - T + B;
  gl_FragColor = vec4(0.5 * vorticity, 0.0, 0.0, 1.0);
}
`;

const VORTICITY_SHADER = `
precision highp float;
precision highp sampler2D;

varying vec2 vUv;
varying vec2 vL;
varying vec2 vR;
varying vec2 vT;
varying vec2 vB;
uniform sampler2D uVelocity;
uniform sampler2D uCurl;
uniform float curl;
uniform float dt;

void main () {
  float L = texture2D(uCurl, vL).x;
  float R = texture2D(uCurl, vR).x;
  float T = texture2D(uCurl, vT).x;
  float B = texture2D(uCurl, vB).x;
  float C = texture2D(uCurl, vUv).x;

  vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
  force /= length(force) + 0.0001;
  force *= curl * C;
  force.y *= -1.0;

  vec2 velocity = texture2D(uVelocity, vUv).xy;
  velocity += force * dt;
  velocity = min(max(velocity, -1000.0), 1000.0);
  gl_FragColor = vec4(velocity, 0.0, 1.0);
}
`;

const PRESSURE_SHADER = `
precision mediump float;
precision mediump sampler2D;

varying highp vec2 vL;
varying highp vec2 vR;
varying highp vec2 vT;
varying highp vec2 vB;
varying highp vec2 vUv;
uniform sampler2D uPressure;
uniform sampler2D uDivergence;

void main () {
  float L = texture2D(uPressure, vL).x;
  float R = texture2D(uPressure, vR).x;
  float T = texture2D(uPressure, vT).x;
  float B = texture2D(uPressure, vB).x;
  float divergence = texture2D(uDivergence, vUv).x;
  float pressure = (L + R + B + T - divergence) * 0.25;
  gl_FragColor = vec4(pressure, 0.0, 0.0, 1.0);
}
`;

const GRADIENT_SUBTRACT_SHADER = `
precision mediump float;
precision mediump sampler2D;

varying highp vec2 vL;
varying highp vec2 vR;
varying highp vec2 vT;
varying highp vec2 vB;
varying highp vec2 vUv;
uniform sampler2D uPressure;
uniform sampler2D uVelocity;

void main () {
  float L = texture2D(uPressure, vL).x;
  float R = texture2D(uPressure, vR).x;
  float T = texture2D(uPressure, vT).x;
  float B = texture2D(uPressure, vB).x;
  vec2 velocity = texture2D(uVelocity, vUv).xy;
  velocity.xy -= vec2(R - L, T - B);
  gl_FragColor = vec4(velocity, 0.0, 1.0);
}
`;

const DISPLAY_SHADER = `
precision highp float;
precision highp sampler2D;

varying vec2 vUv;
uniform sampler2D uTexture;
uniform vec2 dyeTexelSize;
uniform int uExclusionCount;
uniform vec4 uExclusionZones[64];

bool isExcluded (vec2 uv) {
  for (int i = 0; i < 64; i++) {
    if (i < uExclusionCount) {
      vec4 zone = uExclusionZones[i];
      float zoneBottom = 1.0 - zone.w;
      float zoneTop = 1.0 - zone.y;

      if (
        uv.x >= zone.x &&
        uv.x <= zone.z &&
        uv.y >= zoneBottom &&
        uv.y <= zoneTop
      ) {
        return true;
      }
    }
  }

  return false;
}

void main () {
  if (isExcluded(vUv)) {
    discard;
  }

  vec3 sampleCenter = texture2D(uTexture, vUv).rgb;
  float density = max(max(sampleCenter.r, sampleCenter.g), sampleCenter.b);
  float neighborDensity = density;
  neighborDensity = max(neighborDensity, max(max(
    texture2D(uTexture, vUv + vec2(dyeTexelSize.x, 0.0)).r,
    texture2D(uTexture, vUv - vec2(dyeTexelSize.x, 0.0)).r
  ), max(
    texture2D(uTexture, vUv + vec2(0.0, dyeTexelSize.y)).r,
    texture2D(uTexture, vUv - vec2(0.0, dyeTexelSize.y)).r
  )) * 0.92);

  float liquid = smoothstep(0.09, 0.125, neighborDensity);
  float core = smoothstep(0.19, 0.3, density);
  float presence = max(liquid, core);

  if (presence < 0.48) {
    discard;
  }

  float alpha = smoothstep(0.5, 0.72, presence);
  gl_FragColor = vec4(vec3(1.0), alpha);
}
`;

const MAX_EXCLUSION_ZONES = 64;
const MAX_REACTIVE_ZONES = 32;
const FULLSCREEN_TRIANGLES = new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]);
const DEBUG_ENABLED = import.meta.env.DEV;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function updateDebugState(update: Partial<FluidDebugState>) {
  if (!DEBUG_ENABLED || typeof window === "undefined") return;

  window.__dreamFluidDebug = {
    active: false,
    frameCount: 0,
    exclusionZoneCount: 0,
    lastError: null,
    lastIntensity: 0,
    lastSplatAt: 0,
    pendingSplats: 0,
    reactiveZoneCount: 0,
    splatCount: 0,
    ...window.__dreamFluidDebug,
    ...update,
  };

  const debug = window.__dreamFluidDebug;
  document.documentElement.dataset.fluidActive = String(debug.active);
  document.documentElement.dataset.fluidExclusionZoneCount = String(debug.exclusionZoneCount);
  document.documentElement.dataset.fluidFrameCount = String(debug.frameCount);
  document.documentElement.dataset.fluidLastError = debug.lastError ?? "";
  document.documentElement.dataset.fluidPendingSplats = String(debug.pendingSplats);
  document.documentElement.dataset.fluidReactiveZoneCount = String(debug.reactiveZoneCount);
  document.documentElement.dataset.fluidSplatCount = String(debug.splatCount);
}

function compileShader(gl: GL, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) {
    throw new Error("Unable to create WebGL shader.");
  }

  gl.shaderSource(shader, source);
  gl.compileShader(shader);

  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const message = gl.getShaderInfoLog(shader) || "Unknown shader compile error.";
    gl.deleteShader(shader);
    throw new Error(message);
  }

  return shader;
}

function createProgram(gl: GL, fragmentSource: string, uniforms: string[]): ProgramInfo {
  const vertexShader = compileShader(gl, gl.VERTEX_SHADER, BASE_VERTEX_SHADER);
  const fragmentShader = compileShader(gl, gl.FRAGMENT_SHADER, fragmentSource);
  const program = gl.createProgram();

  if (!program) {
    throw new Error("Unable to create WebGL program.");
  }

  gl.attachShader(program, vertexShader);
  gl.attachShader(program, fragmentShader);
  gl.linkProgram(program);
  gl.deleteShader(vertexShader);
  gl.deleteShader(fragmentShader);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const message = gl.getProgramInfoLog(program) || "Unknown WebGL link error.";
    gl.deleteProgram(program);
    throw new Error(message);
  }

  return {
    program,
    uniforms: Object.fromEntries(
      ["texelSize", ...uniforms].map((name) => [name, gl.getUniformLocation(program, name)]),
    ),
  };
}

function getWebGLContext(canvas: HTMLCanvasElement) {
  const params: WebGLContextAttributes = {
    alpha: true,
    antialias: false,
    depth: false,
    premultipliedAlpha: false,
    preserveDrawingBuffer: true,
    stencil: false,
  };

  const webgl2 = canvas.getContext("webgl2", params) as WebGL2RenderingContext | null;

  if (webgl2) {
    webgl2.getExtension("EXT_color_buffer_float");
    const format = {
      filter: webgl2.LINEAR,
      format: webgl2.RGBA,
      internalFormat: webgl2.RGBA16F,
      type: webgl2.HALF_FLOAT,
    };
    return { format, gl: webgl2 as GL };
  }

  const webgl1 = (canvas.getContext("webgl", params) ||
    canvas.getContext("experimental-webgl", params)) as WebGLRenderingContext | null;

  if (!webgl1) {
    return null;
  }

  const halfFloat = webgl1.getExtension("OES_texture_half_float") as {
    HALF_FLOAT_OES: number;
  } | null;
  const colorBufferHalfFloat = webgl1.getExtension("EXT_color_buffer_half_float");

  if (!halfFloat || !colorBufferHalfFloat) {
    return null;
  }

  const format = {
    filter: webgl1.getExtension("OES_texture_half_float_linear") ? webgl1.LINEAR : webgl1.NEAREST,
    format: webgl1.RGBA,
    internalFormat: webgl1.RGBA,
    type: halfFloat.HALF_FLOAT_OES,
  };

  return { format, gl: webgl1 as GL };
}

function getResolution(baseResolution: number, drawingWidth: number, drawingHeight: number) {
  const aspectRatio =
    drawingWidth > drawingHeight ? drawingWidth / drawingHeight : drawingHeight / drawingWidth;
  const min = Math.round(baseResolution);
  const max = Math.round(baseResolution * aspectRatio);

  if (drawingWidth > drawingHeight) {
    return { height: min, width: max };
  }

  return { height: max, width: min };
}

function createFramebufferObject(
  gl: GL,
  width: number,
  height: number,
  format: TextureFormat,
): FramebufferObject {
  const texture = gl.createTexture();
  const framebuffer = gl.createFramebuffer();

  if (!texture || !framebuffer) {
    throw new Error("Unable to create WebGL framebuffer.");
  }

  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, format.filter);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, format.filter);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texImage2D(
    gl.TEXTURE_2D,
    0,
    format.internalFormat,
    width,
    height,
    0,
    format.format,
    format.type,
    null,
  );

  gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);

  if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) {
    gl.deleteTexture(texture);
    gl.deleteFramebuffer(framebuffer);
    throw new Error("WebGL half-float framebuffer is incomplete.");
  }

  return {
    framebuffer,
    height,
    texelSizeX: 1 / width,
    texelSizeY: 1 / height,
    texture,
    width,
  };
}

function createDoubleFramebufferObject(
  gl: GL,
  width: number,
  height: number,
  format: TextureFormat,
): DoubleFramebufferObject {
  const target: DoubleFramebufferObject = {
    read: createFramebufferObject(gl, width, height, format),
    swap() {
      const nextRead = this.write;
      this.write = this.read;
      this.read = nextRead;
    },
    write: createFramebufferObject(gl, width, height, format),
  };

  return target;
}

function deleteFramebufferObject(gl: GL, target: FramebufferObject | null) {
  if (!target) return;
  gl.deleteTexture(target.texture);
  gl.deleteFramebuffer(target.framebuffer);
}

function deleteDoubleFramebufferObject(gl: GL, target: DoubleFramebufferObject | null) {
  if (!target) return;
  deleteFramebufferObject(gl, target.read);
  deleteFramebufferObject(gl, target.write);
}

class FluidDistortion implements FluidDistortionController {
  private animationFrame = 0;
  private canvasHeight = 1;
  private canvasWidth = 1;
  private clearProgram: ProgramInfo;
  private curl: FramebufferObject | null = null;
  private curlStrength: number;
  private densityDissipation: number;
  private destroyed = false;
  private displayProgram: ProgramInfo;
  private divergence: FramebufferObject | null = null;
  private dye: DoubleFramebufferObject | null = null;
  private dyeErosion: number;
  private dyeSplatProgram: ProgramInfo;
  private dyeVelocityScale: number;
  private dyeResolution: number;
  private exclusionZoneUniforms = new Float32Array(MAX_EXCLUSION_ZONES * 4);
  private exclusionZones: FluidExclusionZone[] = [];
  private format: TextureFormat;
  private gl: GL;
  private gradientSubtractProgram: ProgramInfo;
  private lastFrameTime = 0;
  private maxDevicePixelRatio: number;
  private pendingSplats: PendingSplat[] = [];
  private paused = true;
  private pressure: DoubleFramebufferObject | null = null;
  private pressureProgram: ProgramInfo;
  private pressureStrength: number;
  private pressureIterations: number;
  private quadBuffer: WebGLBuffer;
  private simResolution: number;
  private splatForce: number;
  private splatProgram: ProgramInfo;
  private splatRadius: number;
  private velocity: DoubleFramebufferObject | null = null;
  private velocityDissipation: number;
  private vorticityProgram: ProgramInfo;

  private advectionProgram: ProgramInfo;
  private curlProgram: ProgramInfo;
  private divergenceProgram: ProgramInfo;

  constructor(
    private canvas: HTMLCanvasElement,
    options: FluidDistortionOptions,
  ) {
    const context = getWebGLContext(canvas);

    if (!context) {
      throw new Error("Required WebGL half-float support is not available.");
    }

    const { gl, format } = context;
    this.gl = gl;
    this.format = format;
    this.maxDevicePixelRatio = options.maxDevicePixelRatio ?? 1.35;
    this.simResolution = options.simResolution ?? 128;
    this.dyeResolution = Math.round((options.dyeResolution ?? 720) * (options.qualityScale ?? 1));
    this.dyeErosion = options.dyeErosion ?? 0;
    this.dyeVelocityScale = options.dyeVelocityScale ?? 1;
    this.densityDissipation = options.densityDissipation ?? 1.35;
    this.velocityDissipation = options.velocityDissipation ?? 0.22;
    this.pressureStrength = options.pressure ?? 0.8;
    this.pressureIterations = options.pressureIterations ?? 20;
    this.curlStrength = options.vorticity ?? 34;
    this.splatRadius = options.splatRadius ?? 0.24;
    this.splatForce = options.splatForce ?? 6200;

    const quadBuffer = gl.createBuffer();
    if (!quadBuffer) {
      throw new Error("Unable to create WebGL quad buffer.");
    }

    this.quadBuffer = quadBuffer;
    gl.bindBuffer(gl.ARRAY_BUFFER, this.quadBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, FULLSCREEN_TRIANGLES, gl.STATIC_DRAW);
    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.STENCIL_TEST);
    gl.clearColor(0, 0, 0, 0);

    this.clearProgram = createProgram(gl, CLEAR_SHADER, ["uTexture", "value"]);
    this.splatProgram = createProgram(gl, SPLAT_SHADER, [
      "uTarget",
      "aspectRatio",
      "color",
      "point",
      "radius",
    ]);
    this.dyeSplatProgram = createProgram(gl, DYE_SPLAT_SHADER, [
      "uTarget",
      "aspectRatio",
      "color",
      "point",
      "radius",
    ]);
    this.advectionProgram = createProgram(gl, ADVECTION_SHADER, [
      "uVelocity",
      "uSource",
      "velocityTexelSize",
      "sourceTexelSize",
      "dt",
      "dissipation",
      "erosion",
      "velocityScale",
    ]);
    this.divergenceProgram = createProgram(gl, DIVERGENCE_SHADER, ["uVelocity"]);
    this.curlProgram = createProgram(gl, CURL_SHADER, ["uVelocity"]);
    this.vorticityProgram = createProgram(gl, VORTICITY_SHADER, [
      "uVelocity",
      "uCurl",
      "curl",
      "dt",
    ]);
    this.pressureProgram = createProgram(gl, PRESSURE_SHADER, ["uPressure", "uDivergence"]);
    this.gradientSubtractProgram = createProgram(gl, GRADIENT_SUBTRACT_SHADER, [
      "uPressure",
      "uVelocity",
    ]);
    this.displayProgram = createProgram(gl, DISPLAY_SHADER, [
      "uTexture",
      "dyeTexelSize",
      "uExclusionCount",
      "uExclusionZones[0]",
    ]);

    this.resize();
    updateDebugState({ active: true, lastError: null });
    this.resume();
  }

  destroy() {
    if (this.destroyed) return;
    this.destroyed = true;
    this.pause();
    updateDebugState({ active: false, pendingSplats: 0 });
    this.deleteFramebuffers();

    const gl = this.gl;
    gl.deleteBuffer(this.quadBuffer);
    for (const program of [
      this.clearProgram,
      this.splatProgram,
      this.dyeSplatProgram,
      this.advectionProgram,
      this.divergenceProgram,
      this.curlProgram,
      this.vorticityProgram,
      this.pressureProgram,
      this.gradientSubtractProgram,
      this.displayProgram,
    ]) {
      gl.deleteProgram(program.program);
    }
  }

  pause() {
    this.paused = true;
    if (this.animationFrame) {
      window.cancelAnimationFrame(this.animationFrame);
      this.animationFrame = 0;
    }
  }

  resize() {
    if (this.destroyed) return;

    const rect = this.canvas.getBoundingClientRect();
    const cssWidth = Math.max(1, rect.width || window.innerWidth || 1);
    const cssHeight = Math.max(1, rect.height || window.innerHeight || 1);
    const dpr = Math.min(window.devicePixelRatio || 1, this.maxDevicePixelRatio);
    const canvasWidth = Math.max(2, Math.round(cssWidth * dpr));
    const canvasHeight = Math.max(2, Math.round(cssHeight * dpr));

    if (this.canvas.width !== canvasWidth || this.canvas.height !== canvasHeight) {
      this.canvas.width = canvasWidth;
      this.canvas.height = canvasHeight;
    }

    this.canvasWidth = canvasWidth;
    this.canvasHeight = canvasHeight;
    this.initFramebuffers();
  }

  resume() {
    if (this.destroyed || !this.paused) return;
    this.paused = false;
    this.lastFrameTime = window.performance.now();
    this.animationFrame = window.requestAnimationFrame(this.tick);
  }

  setReactiveZones(zones: FluidReactiveZone[]) {
    const count = Math.min(MAX_REACTIVE_ZONES, zones.length);
    updateDebugState({ reactiveZoneCount: count });
  }

  setExclusionZones(zones: FluidExclusionZone[]) {
    this.exclusionZones = zones.slice(0, MAX_EXCLUSION_ZONES);
    this.exclusionZoneUniforms.fill(0);

    this.exclusionZones.forEach((zone, index) => {
      const offset = index * 4;
      this.exclusionZoneUniforms[offset] = clamp(zone.left, 0, 1);
      this.exclusionZoneUniforms[offset + 1] = clamp(zone.top, 0, 1);
      this.exclusionZoneUniforms[offset + 2] = clamp(zone.right, 0, 1);
      this.exclusionZoneUniforms[offset + 3] = clamp(zone.bottom, 0, 1);
    });

    updateDebugState({ exclusionZoneCount: this.exclusionZones.length });
  }

  splat(
    x: number,
    y: number,
    deltaX: number,
    deltaY: number,
    intensity = 1,
    radiusScale = 1,
    cap = true,
  ) {
    this.enqueueSplat(x, y, deltaX, deltaY, intensity, true, radiusScale, cap);
  }

  push(x: number, y: number, deltaX: number, deltaY: number, intensity = 1) {
    this.enqueueSplat(x, y, deltaX, deltaY, intensity, false, 1, false);
  }

  private enqueueSplat(
    x: number,
    y: number,
    deltaX: number,
    deltaY: number,
    intensity: number,
    dye: boolean,
    radiusScale: number,
    cap: boolean,
  ) {
    if (this.destroyed || this.isPointExcluded(x, y)) return;

    this.pendingSplats.push({
      cap,
      deltaX,
      deltaY,
      dye,
      intensity: clamp(intensity, 0.02, 1.75),
      radiusScale: clamp(radiusScale, 0.12, 1.6),
      x,
      y,
    });

    if (this.pendingSplats.length > 96) {
      this.pendingSplats.splice(0, this.pendingSplats.length - 96);
    }

    updateDebugState({
      lastIntensity: clamp(intensity, 0.02, 1.75),
      lastSplatAt: window.performance.now(),
      pendingSplats: this.pendingSplats.length,
      splatCount: (window.__dreamFluidDebug?.splatCount ?? 0) + 1,
    });
  }

  private bindProgram(program: ProgramInfo, texelSizeX = 0, texelSizeY = 0) {
    const gl = this.gl;
    gl.useProgram(program.program);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.quadBuffer);

    const position = gl.getAttribLocation(program.program, "aPosition");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    gl.uniform2f(program.uniforms.texelSize, texelSizeX, texelSizeY);
  }

  private blit(target: FramebufferObject | null) {
    const gl = this.gl;
    if (target) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, target.framebuffer);
      gl.viewport(0, 0, target.width, target.height);
    } else {
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, this.canvasWidth, this.canvasHeight);
    }

    gl.drawArrays(gl.TRIANGLES, 0, 6);
  }

  private bindTexture(texture: WebGLTexture, unit: number) {
    const gl = this.gl;
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    return unit;
  }

  private correctRadius(radius: number) {
    const aspectRatio = this.canvasWidth / this.canvasHeight;
    return aspectRatio > 1 ? radius * aspectRatio : radius;
  }

  private isPointExcluded(clientX: number, clientY: number) {
    if (this.exclusionZones.length === 0) return false;

    const x = clamp(clientX / Math.max(1, window.innerWidth), 0, 1);
    const y = clamp(clientY / Math.max(1, window.innerHeight), 0, 1);

    return this.exclusionZones.some(
      (zone) => x >= zone.left && x <= zone.right && y >= zone.top && y <= zone.bottom,
    );
  }

  private deleteFramebuffers() {
    deleteDoubleFramebufferObject(this.gl, this.velocity);
    deleteDoubleFramebufferObject(this.gl, this.dye);
    deleteDoubleFramebufferObject(this.gl, this.pressure);
    deleteFramebufferObject(this.gl, this.divergence);
    deleteFramebufferObject(this.gl, this.curl);
    this.velocity = null;
    this.dye = null;
    this.pressure = null;
    this.divergence = null;
    this.curl = null;
  }

  private initFramebuffers() {
    if (!this.canvasWidth || !this.canvasHeight) return;

    const sim = getResolution(this.simResolution, this.canvasWidth, this.canvasHeight);
    const dye = getResolution(this.dyeResolution, this.canvasWidth, this.canvasHeight);

    if (
      this.velocity?.read.width === sim.width &&
      this.velocity.read.height === sim.height &&
      this.dye?.read.width === dye.width &&
      this.dye.read.height === dye.height
    ) {
      return;
    }

    this.deleteFramebuffers();
    this.velocity = createDoubleFramebufferObject(this.gl, sim.width, sim.height, this.format);
    this.dye = createDoubleFramebufferObject(this.gl, dye.width, dye.height, this.format);
    this.pressure = createDoubleFramebufferObject(this.gl, sim.width, sim.height, this.format);
    this.divergence = createFramebufferObject(this.gl, sim.width, sim.height, this.format);
    this.curl = createFramebufferObject(this.gl, sim.width, sim.height, this.format);

    this.clearTarget(this.velocity.read);
    this.clearTarget(this.velocity.write);
    this.clearTarget(this.dye.read);
    this.clearTarget(this.dye.write);
    this.clearTarget(this.pressure.read);
    this.clearTarget(this.pressure.write);
    this.clearTarget(this.divergence);
    this.clearTarget(this.curl);
  }

  private clearTarget(target: FramebufferObject) {
    const gl = this.gl;
    gl.bindFramebuffer(gl.FRAMEBUFFER, target.framebuffer);
    gl.viewport(0, 0, target.width, target.height);
    gl.clear(gl.COLOR_BUFFER_BIT);
  }

  private processPendingSplats() {
    if (!this.velocity || !this.dye || this.pendingSplats.length === 0) return;

    const splats = this.pendingSplats.splice(0);
    updateDebugState({ pendingSplats: 0 });
    for (const splat of splats) {
      this.applyPointerSplat(splat);
    }
  }

  private applyPointerSplat(splat: PendingSplat) {
    if (!this.velocity || !this.dye) return;
    if (this.isPointExcluded(splat.x, splat.y)) return;

    const rect = this.canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const texcoordX = clamp((splat.x - rect.left) / rect.width, 0, 1);
    const texcoordY = clamp(1 - (splat.y - rect.top) / rect.height, 0, 1);
    const length = Math.hypot(splat.deltaX, splat.deltaY);
    const directionX = length > 0 ? splat.deltaX / length : 0;
    const directionY = length > 0 ? -splat.deltaY / length : 0;
    const normalizedSpeed = clamp(splat.intensity, 0, 0.9);
    const force = this.splatForce * (0.34 + normalizedSpeed * 0.5);
    const velocityX = (splat.deltaX / Math.max(1, rect.width)) * force;
    const velocityY = (-splat.deltaY / Math.max(1, rect.height)) * force;
    const radius =
      this.correctRadius(
        (this.splatRadius * (0.46 + splat.intensity * 0.42 + normalizedSpeed * 0.12)) / 100,
      ) * splat.radiusScale;
    const density = 0.4 + normalizedSpeed * 0.24;
    const fluidColor: FluidColor = [density, density, density];
    const capDensity = 0.48 + normalizedSpeed * 0.22;
    const capColor: FluidColor = [capDensity, capDensity, capDensity];

    const velocityRadius = splat.dye ? radius * 0.72 : radius * 2.35;
    this.applySplat(this.velocity, texcoordX, texcoordY, [velocityX, velocityY, 0], velocityRadius);

    if (!splat.dye) return;

    this.applySplat(this.dye, texcoordX, texcoordY, fluidColor, radius * 1.16, true);

    if (splat.cap && length > 0) {
      this.applySplat(
        this.dye,
        texcoordX + directionX * radius * 6,
        texcoordY + directionY * radius * 6,
        capColor,
        radius * 0.72,
        true,
      );
    }
  }

  private applySplat(
    target: DoubleFramebufferObject,
    x: number,
    y: number,
    color: FluidColor,
    radius: number,
    clampDye = false,
  ) {
    const gl = this.gl;
    const program = clampDye ? this.dyeSplatProgram : this.splatProgram;

    this.bindProgram(program, target.read.texelSizeX, target.read.texelSizeY);
    gl.uniform1i(program.uniforms.uTarget, this.bindTexture(target.read.texture, 0));
    gl.uniform1f(program.uniforms.aspectRatio, this.canvasWidth / this.canvasHeight);
    gl.uniform2f(program.uniforms.point, clamp(x, 0, 1), clamp(y, 0, 1));
    gl.uniform3f(program.uniforms.color, color[0], color[1], color[2]);
    gl.uniform1f(program.uniforms.radius, Math.max(0.000035, radius));
    this.blit(target.write);
    target.swap();
  }

  private step(deltaTime: number) {
    if (!this.velocity || !this.dye || !this.divergence || !this.curl || !this.pressure) return;

    const gl = this.gl;
    gl.disable(gl.BLEND);

    this.bindProgram(
      this.curlProgram,
      this.velocity.read.texelSizeX,
      this.velocity.read.texelSizeY,
    );
    gl.uniform1i(
      this.curlProgram.uniforms.uVelocity,
      this.bindTexture(this.velocity.read.texture, 0),
    );
    this.blit(this.curl);

    this.bindProgram(
      this.vorticityProgram,
      this.velocity.read.texelSizeX,
      this.velocity.read.texelSizeY,
    );
    gl.uniform1i(
      this.vorticityProgram.uniforms.uVelocity,
      this.bindTexture(this.velocity.read.texture, 0),
    );
    gl.uniform1i(this.vorticityProgram.uniforms.uCurl, this.bindTexture(this.curl.texture, 1));
    gl.uniform1f(this.vorticityProgram.uniforms.curl, this.curlStrength);
    gl.uniform1f(this.vorticityProgram.uniforms.dt, deltaTime);
    this.blit(this.velocity.write);
    this.velocity.swap();

    this.bindProgram(
      this.divergenceProgram,
      this.velocity.read.texelSizeX,
      this.velocity.read.texelSizeY,
    );
    gl.uniform1i(
      this.divergenceProgram.uniforms.uVelocity,
      this.bindTexture(this.velocity.read.texture, 0),
    );
    this.blit(this.divergence);

    this.bindProgram(
      this.clearProgram,
      this.pressure.read.texelSizeX,
      this.pressure.read.texelSizeY,
    );
    gl.uniform1i(
      this.clearProgram.uniforms.uTexture,
      this.bindTexture(this.pressure.read.texture, 0),
    );
    gl.uniform1f(this.clearProgram.uniforms.value, this.pressureStrength);
    this.blit(this.pressure.write);
    this.pressure.swap();

    this.bindProgram(
      this.pressureProgram,
      this.pressure.read.texelSizeX,
      this.pressure.read.texelSizeY,
    );
    gl.uniform1i(
      this.pressureProgram.uniforms.uDivergence,
      this.bindTexture(this.divergence.texture, 0),
    );
    for (let i = 0; i < this.pressureIterations; i += 1) {
      gl.uniform1i(
        this.pressureProgram.uniforms.uPressure,
        this.bindTexture(this.pressure.read.texture, 1),
      );
      this.blit(this.pressure.write);
      this.pressure.swap();
    }

    this.bindProgram(
      this.gradientSubtractProgram,
      this.velocity.read.texelSizeX,
      this.velocity.read.texelSizeY,
    );
    gl.uniform1i(
      this.gradientSubtractProgram.uniforms.uPressure,
      this.bindTexture(this.pressure.read.texture, 0),
    );
    gl.uniform1i(
      this.gradientSubtractProgram.uniforms.uVelocity,
      this.bindTexture(this.velocity.read.texture, 1),
    );
    this.blit(this.velocity.write);
    this.velocity.swap();

    this.bindProgram(
      this.advectionProgram,
      this.velocity.read.texelSizeX,
      this.velocity.read.texelSizeY,
    );
    gl.uniform1i(
      this.advectionProgram.uniforms.uVelocity,
      this.bindTexture(this.velocity.read.texture, 0),
    );
    gl.uniform1i(
      this.advectionProgram.uniforms.uSource,
      this.bindTexture(this.velocity.read.texture, 1),
    );
    gl.uniform2f(
      this.advectionProgram.uniforms.velocityTexelSize,
      this.velocity.read.texelSizeX,
      this.velocity.read.texelSizeY,
    );
    gl.uniform2f(
      this.advectionProgram.uniforms.sourceTexelSize,
      this.velocity.read.texelSizeX,
      this.velocity.read.texelSizeY,
    );
    gl.uniform1f(this.advectionProgram.uniforms.dt, deltaTime);
    gl.uniform1f(this.advectionProgram.uniforms.dissipation, this.velocityDissipation);
    gl.uniform1f(this.advectionProgram.uniforms.erosion, 0);
    gl.uniform1f(this.advectionProgram.uniforms.velocityScale, 1);
    this.blit(this.velocity.write);
    this.velocity.swap();

    this.bindProgram(this.advectionProgram, this.dye.read.texelSizeX, this.dye.read.texelSizeY);
    gl.uniform1i(
      this.advectionProgram.uniforms.uVelocity,
      this.bindTexture(this.velocity.read.texture, 0),
    );
    gl.uniform1i(
      this.advectionProgram.uniforms.uSource,
      this.bindTexture(this.dye.read.texture, 1),
    );
    gl.uniform2f(
      this.advectionProgram.uniforms.velocityTexelSize,
      this.velocity.read.texelSizeX,
      this.velocity.read.texelSizeY,
    );
    gl.uniform2f(
      this.advectionProgram.uniforms.sourceTexelSize,
      this.dye.read.texelSizeX,
      this.dye.read.texelSizeY,
    );
    gl.uniform1f(this.advectionProgram.uniforms.dt, deltaTime);
    gl.uniform1f(this.advectionProgram.uniforms.dissipation, this.densityDissipation);
    gl.uniform1f(this.advectionProgram.uniforms.erosion, this.dyeErosion);
    gl.uniform1f(this.advectionProgram.uniforms.velocityScale, this.dyeVelocityScale);
    this.blit(this.dye.write);
    this.dye.swap();
  }

  private render() {
    if (!this.dye) return;

    const gl = this.gl;
    gl.disable(gl.BLEND);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, this.canvasWidth, this.canvasHeight);
    gl.clear(gl.COLOR_BUFFER_BIT);
    this.bindProgram(this.displayProgram, this.dye.read.texelSizeX, this.dye.read.texelSizeY);
    gl.uniform1i(this.displayProgram.uniforms.uTexture, this.bindTexture(this.dye.read.texture, 0));
    gl.uniform2f(
      this.displayProgram.uniforms.dyeTexelSize,
      this.dye.read.texelSizeX,
      this.dye.read.texelSizeY,
    );
    gl.uniform1i(this.displayProgram.uniforms.uExclusionCount, this.exclusionZones.length);
    gl.uniform4fv(this.displayProgram.uniforms["uExclusionZones[0]"], this.exclusionZoneUniforms);
    this.blit(null);
  }

  private tick = (now: number) => {
    if (this.destroyed || this.paused) return;

    const deltaTime = clamp((now - this.lastFrameTime) / 1000, 0.001, 0.0167);
    this.lastFrameTime = now;

    this.processPendingSplats();
    this.step(deltaTime);
    this.render();
    updateDebugState({ frameCount: (window.__dreamFluidDebug?.frameCount ?? 0) + 1 });

    this.animationFrame = window.requestAnimationFrame(this.tick);
  };
}

export function createFluidDistortion(
  canvas: HTMLCanvasElement,
  options: FluidDistortionOptions = {},
): FluidDistortionController | null {
  try {
    return new FluidDistortion(canvas, options);
  } catch (error) {
    console.warn("Fluid distortion disabled:", error);
    updateDebugState({
      active: false,
      lastError: error instanceof Error ? error.message : String(error),
    });
    return null;
  }
}
