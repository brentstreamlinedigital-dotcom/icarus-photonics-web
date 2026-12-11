import { r as N, j as f } from "./index-BxJvU6ii.js";

// Procedural scene fallback
const SCENE_W = 2048;
const SCENE_H = 1024;

function mulberry32(a) {
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const gray = (v, a = 1) => {
  const n = Math.round(clamp01(v) * 255);
  return `rgba(${n},${n},${n},${a})`;
};

function generateScene(cvVis, cvHeat) {
  const W = cvVis.width;
  const H = cvVis.height;
  const ctxs = [cvVis.getContext('2d'), cvHeat.getContext('2d')];
  const R = mulberry32(0x1ca205);
  const rnd = (a, b) => a + (b - a) * R();
  const HZ = H * 0.5;

  const each = (fn) => ctxs.forEach((c, k) => fn(c, k));
  const fillPair = (vh, a, path) => each((c, k) => {
    c.fillStyle = gray(vh[k], a); c.beginPath(); path(c); c.fill();
  });
  const gradPair = (x0, y0, x1, y1, stops, path) => each((c, k) => {
    const g = c.createLinearGradient(x0, y0, x1, y1);
    stops.forEach((s) => g.addColorStop(s[0], gray(s[1 + k])));
    c.fillStyle = g; c.beginPath(); path(c); c.fill();
  });
  const ellipse = (x, y, rx, ry, rot = 0) => (c) => c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);

  gradPair(0, 0, 0, HZ + 30, [[0, 0.07, 0.0], [0.55, 0.15, 0.03], [1, 0.34, 0.10]], (c) => c.rect(0, 0, W, HZ + 30));

  const cv0 = ctxs[0];
  for (let i = 0; i < 420; i++) {
    const y = Math.pow(R(), 1.5) * HZ * 0.92;
    cv0.fillStyle = gray(rnd(0.5, 1), rnd(0.35, 1));
    const s = R() < 0.1 ? 2 : 1;
    cv0.fillRect(rnd(0, W), y, s, s);
  }
  for (let i = 0; i < 70; i++) {
    const t = R();
    const x = W * (0.12 + 0.65 * t) + rnd(-90, 90);
    const y = HZ * (0.04 + 0.62 * t) + rnd(-40, 40);
    const r = rnd(90, 230);
    const g = cv0.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, gray(0.8, 0.05)); g.addColorStop(1, gray(0.8, 0));
    cv0.fillStyle = g; cv0.fillRect(x - r, y - r, r * 2, r * 2);
  }

  const ridge = (base, amp, vh) => {
    const p = [rnd(0, 6), rnd(0, 6), rnd(0, 6)];
    fillPair(vh, 1, (c) => {
      c.moveTo(0, H);
      for (let x = 0; x <= W; x += 6) {
        const y = base - amp * (0.5 + 0.5 * Math.sin(x * 0.0041 + p[0])) * 0.6
          - amp * 0.3 * Math.sin(x * 0.0112 + p[1]) - amp * 0.12 * Math.sin(x * 0.031 + p[2]);
        c.lineTo(x, y);
      }
      c.lineTo(W, H);
    });
  };
  ridge(HZ - 26, 80, [0.22, 0.14]);
  ridge(HZ - 8, 52, [0.17, 0.17]);
  ridge(HZ + 8, 28, [0.14, 0.20]);

  gradPair(0, HZ, 0, H, [[0, 0.17, 0.20], [0.35, 0.14, 0.26], [1, 0.10, 0.32]], (c) => c.rect(0, HZ + 6, W, H));
  for (let i = 0; i < 6000; i++) {
    const y = HZ + 8 + Math.pow(R(), 0.8) * (H - HZ - 8);
    const d = (y - HZ) / (H - HZ);
    const s = 1 + d * 2.4 * R();
    const x = rnd(0, W);
    ctxs[0].fillStyle = gray(rnd(0.07, 0.30), 0.5); ctxs[0].fillRect(x, y, s, s * 0.7);
    ctxs[1].fillStyle = gray(rnd(0.22, 0.34), 0.5); ctxs[1].fillRect(x, y, s, s * 0.7);
  }
}

// Shaders
const VERT = `
attribute vec2 p;
varying vec2 vUv;
void main(){ vUv = p * 0.5 + 0.5; gl_Position = vec4(p, 0.0, 1.0); }
`;

const FRAG = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 vUv;
uniform sampler2D uVis;
uniform sampler2D uHeat;
uniform float uTime;
uniform float uReveal;
uniform float uDip;
uniform float uPal;
uniform float uIdle;
uniform vec3  uW;
uniform vec2  uPan;
uniform float uPhoto;

float hash(vec2 p){
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float vnoise(vec2 p){
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p){
  float s = 0.0; float a = 0.5;
  for (int i = 0; i < 4; i++) { s += a * vnoise(p); p *= 2.03; a *= 0.5; }
  return s;
}

vec2 sceneUV(vec2 q){
  float r2 = dot(q, q);
  q *= 1.0 - 0.13 * r2;
  return vec2(0.5 + uPan.x + q.x * 0.161, 0.55 + uPan.y - q.y * 0.322);
}

float nvgIntensity(vec2 uv){
  float L = texture2D(uVis, uv).r;
  float d = fbm(uv * vec2(900.0, 450.0)) - 0.5;
  L += d * 0.20 * smoothstep(0.15, 0.45, L);
  float b = 0.0;
  for (int i = 0; i < 8; i++) {
    float a = float(i) * 0.785398;
    b += texture2D(uVis, uv + vec2(cos(a) * 0.005, sin(a) * 0.010)).r;
  }
  b *= 0.125;
  float I = L * 3.2;
  I = I / (1.0 + 0.40 * I) * 1.22;
  I += max(b * 3.2 - 0.80, 0.0) * 0.38;
  return I;
}

float thermalT(vec2 q, float cells){
  vec2 g = q;
  if (cells > 0.0) g = floor(q * cells + 0.5) / cells;
  vec2 uv = sceneUV(g);
  uv.x += uDip * 0.006 * sin(g.y * 38.0 + uTime * 70.0);
  float h = texture2D(uHeat, uv).r * 0.4;
  for (int i = 0; i < 4; i++) {
    float a = float(i) * 1.5708 + 0.785;
    h += texture2D(uHeat, uv + vec2(cos(a) * 0.0032, sin(a) * 0.0064) * (uPhoto > 0.5 ? 0.3 : 1.0)).r * 0.15;
  }
  if (uPhoto < 0.5) h += (texture2D(uVis, uv).r - 0.25) * 0.10;
  h += (hash(floor(g * 120.0) + fract(uTime) * 57.0) - 0.5) * 0.035;
  float T = clamp((h - 0.02) / 0.95, 0.0, 1.0);
  return uPhoto > 0.5 ? T : pow(T, 0.88);
}

vec3 iron(float T){
  vec3 c = mix(vec3(0.0, 0.0, 0.015), vec3(0.11, 0.0, 0.22), smoothstep(0.0, 0.18, T));
  c = mix(c, vec3(0.13, 0.07, 0.46), smoothstep(0.16, 0.34, T));
  c = mix(c, vec3(0.52, 0.07, 0.52), smoothstep(0.32, 0.48, T));
  c = mix(c, vec3(0.85, 0.20, 0.20), smoothstep(0.46, 0.60, T));
  c = mix(c, vec3(1.00, 0.52, 0.06), smoothstep(0.58, 0.72, T));
  c = mix(c, vec3(1.00, 0.85, 0.28), smoothstep(0.70, 0.86, T));
  c = mix(c, vec3(1.00, 0.97, 0.88), smoothstep(0.85, 1.00, T));
  return c;
}

void main(){
  vec2 q = vUv * 2.0 - 1.0;
  float r = length(q);
  float edge = 1.0 - smoothstep(0.990, 1.0, r);

  float rv = clamp(uReveal, 0.0, 1.0);
  float ap = mix(0.40, 1.03, rv * rv * (3.0 - 2.0 * rv));
  float m = (1.0 - smoothstep(ap - 0.12, ap, r)) * smoothstep(0.0, 0.10, rv);

  float grain = hash(gl_FragCoord.xy * 0.5 + fract(uTime) * vec2(61.3, 37.7));
  vec3 col = vec3(0.004, 0.006, 0.008) + vec3(0.010, 0.034, 0.014) * uIdle * (0.3 + grain);

  vec2 uv = sceneUV(q);
  uv.x += uDip * 0.006 * sin(q.y * 38.0 + uTime * 70.0);

  vec3 img = vec3(0.0);
  float I = 0.0;
  vec3 photo = vec3(0.0);
  if (uPhoto > 0.5 && uW.x + uW.z > 0.001) {
    photo = texture2D(uVis, uv).rgb;
    I = dot(photo, vec3(0.30, 0.59, 0.11)) * 1.7;
  } else if (uW.x + uW.z > 0.001) {
    I = nvgIntensity(uv);
    float spark = step(0.9993, hash(floor(gl_FragCoord.xy * 0.5) + fract(uTime * 1.7) * 91.0)) * 0.55;
    I += (grain - 0.5) * (0.20 + 0.18 * clamp(1.0 - I, 0.0, 1.0)) + spark * smoothstep(0.1, 0.4, I);
    I = max(I, 0.0);
  }
  vec3 phos = vec3(0.13, 0.86, 0.27);
  vec3 nvg = phos * min(I, 1.5) + vec3(0.010, 0.028, 0.008);
  nvg = mix(nvg, vec3(0.70, 1.0, 0.70) * I, smoothstep(0.9, 1.4, I) * 0.25);

  if (uPhoto > 0.5) {
    float n = (grain - 0.5) * 0.10;
    float spk = step(0.9995, hash(floor(gl_FragCoord.xy * 0.5) + fract(uTime * 1.7) * 91.0)) * 0.35;
    nvg = photo * 1.06 + phos * (n + spk) * (0.4 + I);
  }

  if (uW.x > 0.001) img += uW.x * nvg;

  if (uW.y > 0.001) {
    float Tt = thermalT(q, uPhoto > 0.5 ? 260.0 : 110.0);
    vec3 th = mix(iron(Tt), vec3(pow(Tt, 0.85)), uPal);
    img += uW.y * th;
  }

  if (uW.z > 0.001) {
    float Tb = thermalT(q, 0.0);
    vec3 g = uPhoto > 0.5 ? photo * 0.82 : phos * min(I, 1.4) * 0.80 + vec3(0.008, 0.022, 0.006);
    float hot = smoothstep(0.50, 0.78, Tb);
    float warm = smoothstep(0.34, 0.55, Tb) * 0.18;
    vec3 amber = mix(vec3(1.0, 0.50, 0.06), vec3(1.0, 0.90, 0.62), smoothstep(0.78, 1.0, Tb));
    vec3 c = mix(g, g * vec3(1.25, 0.95, 0.55), warm);
    c = mix(c, amber * (0.55 + 0.55 * min(I, 1.0)), hot * 0.92);
    img += uW.z * c;
  }

  img *= 1.0 - 0.62 * smoothstep(0.60, 1.0, r);
  img *= 1.0 - 0.92 * uDip;
  img *= mix(0.55, 1.0, rv);
  col = mix(col, img, m);
  col += (hash(gl_FragCoord.xy + 7.0) - 0.5) / 255.0;
  gl_FragColor = vec4(col * edge, edge);
}
`;

function glRenderer(canvas) {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: 'high-performance' });
  if (!gl) throw new Error('no webgl');
  let prog; let tex = []; let loc = {}; let bitmaps = null; let lost = false;

  const compile = (type, src) => {
    const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  };
  const init = () => {
    prog = gl.createProgram();
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const a = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    ['uVis', 'uHeat', 'uTime', 'uReveal', 'uDip', 'uPal', 'uIdle', 'uW', 'uPan', 'uPhoto'].forEach((n) => { loc[n] = gl.getUniformLocation(prog, n); });
    gl.uniform1i(loc.uVis, 0); gl.uniform1i(loc.uHeat, 1);
    tex = [];
    if (bitmaps) upload();
  };
  const upload = () => {
    gl.uniform1f(loc.uPhoto, bitmaps.photo ? 1 : 0);
    const aniso = gl.getExtension('EXT_texture_filter_anisotropic');
    [bitmaps.vis, bitmaps.heat].forEach((bmp, i) => {
      const t = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bmp);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 4);
      tex[i] = t;
    });
  };
  init();
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); lost = true; });
  canvas.addEventListener('webglcontextrestored', () => { lost = false; loc = {}; init(); });

  return {
    kind: 'webgl',
    setScene(b) { bitmaps = b; upload(); },
    resize(px) { if (canvas.width !== px) { canvas.width = px; canvas.height = px; } },
    draw(u) {
      if (lost || !tex.length) return;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(loc.uTime, u.time); gl.uniform1f(loc.uReveal, u.reveal); gl.uniform1f(loc.uDip, u.dip);
      gl.uniform1f(loc.uPal, u.pal); gl.uniform1f(loc.uIdle, u.idle);
      gl.uniform3f(loc.uW, u.w[0], u.w[1], u.w[2]); gl.uniform2f(loc.uPan, u.pan[0], u.pan[1]);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    },
  };
}

function canvas2DRenderer(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('no 2d');
  let layers = null; let src = null;
  return {
    kind: '2d',
    setScene(b) { src = b; },
    resize(px) { if (canvas.width !== px) { canvas.width = px; canvas.height = px; } },
    draw() {
      const s = canvas.width;
      ctx.clearRect(0, 0, s, s);
      ctx.save(); ctx.beginPath(); ctx.arc(s / 2, s / 2, s / 2, 0, Math.PI * 2); ctx.clip();
      ctx.fillStyle = '#010203'; ctx.fillRect(0, 0, s, s);
      ctx.restore();
    }
  };
}

function createRenderer(mount) {
  try {
    return glRenderer(mount());
  } catch (err) {
    return canvas2DRenderer(mount());
  }
}

// Spring physics
class Spring {
  constructor(k, c) { this.k = k; this.c = c; this.x = 0; this.v = 0; this.t = 0; }
  step(dt) { this.v += (this.k * (this.t - this.x) - this.c * this.v) * dt; this.x += this.v * dt; }
  get settled() { return Math.abs(this.v) < 0.002 && Math.abs(this.t - this.x) < 0.002; }
}

const MODES = {
  off: { name: 'Off', w: [0, 0, 0] },
  nvg: { name: 'NVG', w: [1, 0, 0] },
  thermal: { name: 'Thermal', w: [0, 1, 0] },
  blend: { name: 'NVG / Thermal blend', w: [0, 0, 1] },
};

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

export default function ScopeHero() {
  const stageRef = N.useRef(null);
  const fitRef = N.useRef(null);
  const scopeRef = N.useRef(null);
  const hazeRef = N.useRef(null);
  const slotRef = N.useRef(null);
  const capModeRef = N.useRef(null);
  const capHintRef = N.useRef(null);
  const dModeRef = N.useRef(null);
  const dSubRef = N.useRef(null);
  const palBtnRef = N.useRef(null);

  const [activeMode, setActiveMode] = N.useState('nvg');
  const [activePal, setActivePal] = N.useState(0);

  const stateRef = N.useRef({
    mode: 'nvg',
    pal: 0,
    w: [1, 0, 0],
    power: 1,
    powerTarget: 1,
    reveal: 0,
    trans: null,
    holdUntil: performance.now() + 3500,
    sticky: false,
  });

  const setMode = N.useCallback((next) => {
    const s = stateRef.current;
    if (next === s.mode) { s.holdUntil = performance.now() + 4500; return; }
    const prev = s.mode;
    const now = performance.now();
    s.mode = next;
    s.holdUntil = now + 4500;
    if (next === 'off') {
      s.powerTarget = 0;
    } else {
      s.powerTarget = 1;
      if (prev === 'off') { s.w = MODES[next].w.slice(); s.trans = { t0: now, dur: 650, warm: true }; }
      else s.trans = { t0: now, dur: 520, to: MODES[next].w, swapped: false };
    }
    setActiveMode(next);
  }, []);

  const togglePal = N.useCallback(() => {
    const s = stateRef.current;
    s.pal = s.pal ? 0 : 1;
    s.holdUntil = performance.now() + 4500;
    if (s.mode === 'thermal' || s.mode === 'blend') {
      s.trans = { t0: performance.now(), dur: 360, to: s.w.slice(), swapped: false };
    }
    setActivePal(s.pal);
  }, []);

  N.useEffect(() => {
    const stage = stageRef.current;
    const fit = fitRef.current;
    const scope = scopeRef.current;
    const haze = hazeRef.current;
    const slot = slotRef.current;
    if (!stage || !fit || !scope || !slot) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const yaw = new Spring(34, 8.6);
    const pitch = new Spring(34, 8.6);
    const panX = new Spring(22, 9);
    const panY = new Spring(22, 9);

    const PAN_REACH_X = 0.42;
    const PAN_REACH_Y = 0.32;
    const PAN_X = 0.30;
    const PAN_UP = 0.12;
    const PAN_DOWN = 0.10;

    const input = { inside: false, nx: 0, ny: 0, px: 0, py: 0, lastMove: 0, touch: false };

    let dirty = true;
    let sceneReady = false;

    const renderer = createRenderer(() => {
      const c = document.createElement('canvas');
      c.setAttribute('aria-hidden', 'true');
      slot.replaceChildren(c);
      return c;
    });

    const updateHint = () => {
      if (!capHintRef.current) return;
      const m = stateRef.current.mode;
      capHintRef.current.textContent = !sceneReady ? 'Calibrating optics…'
        : m === 'off' ? 'Scope off. Press NVG, Thermal or Blend'
        : (window.matchMedia('(pointer: coarse)').matches ? 'Drag across the scope to scan' : 'Move across the scope to scan');
    };

    const sceneLoaded = (bitmaps) => {
      renderer.setScene(bitmaps);
      sceneReady = true; dirty = true;
      updateHint();
      fit.classList.add('is-live');
    };

    const loadImages = async ({ vis, heat, photo }) => {
      const fitImg = async (url) => {
        const resp = await fetch(url);
        const blob = await resp.blob();
        const bmp = await createImageBitmap(blob);
        const c = document.createElement('canvas'); c.width = SCENE_W; c.height = SCENE_H;
        const s = Math.max(SCENE_W / bmp.width, SCENE_H / bmp.height);
        const w = bmp.width * s; const h = bmp.height * s;
        c.getContext('2d').drawImage(bmp, (SCENE_W - w) / 2, (SCENE_H - h) / 2, w, h);
        return c;
      };
      const [v, h] = await Promise.all([fitImg(vis), fitImg(heat)]);
      sceneLoaded({ vis: v, heat: h, photo: !!photo });
    };

    const loadGenerated = () => {
      const v = document.createElement('canvas'); const h = document.createElement('canvas');
      v.width = h.width = SCENE_W; v.height = h.height = SCENE_H;
      generateScene(v, h);
      sceneLoaded({ vis: v, heat: h });
    };

    // Load assets
    loadImages({ vis: new URL('./bushveld-nvg.jpg', import.meta.url).href, heat: new URL('./bushveld-thermal.jpg', import.meta.url).href, photo: true })
      .catch((err) => {
        console.warn('[scope] fallback to procedural scene', err);
        loadGenerated();
      });

    const onMove = (e) => {
      const sr = stage.getBoundingClientRect();
      const x = e.clientX; const y = e.clientY;
      input.touch = e.pointerType === 'touch';
      input.lastMove = performance.now();
      const inside = x > sr.left - sr.width * 0.16 && x < sr.right + sr.width * 0.16 && y > sr.top - sr.height * 0.1 && y < sr.bottom + sr.height * 0.1;
      input.inside = inside;
      if (inside) {
        input.nx = clamp((x - (sr.left + sr.width / 2)) / (sr.width * 0.9), -1, 1);
        input.ny = clamp((y - (sr.top + sr.height * 0.42)) / (sr.height * 0.7), -1, 1);
        input.px = clamp((x - (sr.left + sr.width / 2)) / (sr.width * PAN_REACH_X), -1, 1);
        input.py = clamp((y - (sr.top + sr.height * 0.37)) / (sr.height * PAN_REACH_Y), -1, 1);
      }
      if (inside && input.touch) stateRef.current.sticky = true;
    };
    const onLeave = () => { input.inside = false; };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);
    window.addEventListener('blur', onLeave);

    const resize = () => {
      const w = stage.clientWidth;
      const k = w / 640;
      fit.style.transform = `scale(${k})`;
      renderer.resize(Math.round(clamp(500 * k * Math.min(window.devicePixelRatio || 1, 2), 160, 1000)));
      dirty = true;
    };
    const ro = new ResizeObserver(resize);
    ro.observe(stage);
    resize();

    let animId = 0;
    let last = performance.now();
    let visible = true;
    let lastU = 0;

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0 });
    io.observe(stage);

    const frame = (now) => {
      animId = requestAnimationFrame(frame);
      if (!visible || document.hidden) { last = now; return; }
      const raw = clamp((now - last) / 1000, 0.001, 0.5);
      const dt = Math.min(raw, 0.033); last = now;
      const still = reduced.matches;

      let tilt = input.inside;
      if (input.touch && now - input.lastMove > 1800) tilt = false;
      const nx = tilt ? input.nx : 0; const ny = tilt ? input.ny : 0;
      const px = tilt ? input.px : 0; const py = tilt ? input.py : 0;
      if (still) {
        yaw.x = yaw.t = pitch.x = pitch.t = panX.x = panX.t = panY.x = panY.t = 0;
        yaw.v = pitch.v = panX.v = panY.v = 0;
      } else {
        yaw.t = nx * 7; pitch.t = -ny * 5;
        panX.t = px * PAN_X; panY.t = py * (py < 0 ? PAN_UP : PAN_DOWN);
        yaw.step(dt); pitch.step(dt); panX.step(dt); panY.step(dt);
      }

      const s = stateRef.current;
      const wantReveal = input.inside || s.sticky || now < s.holdUntil;
      const rt = wantReveal ? 1 : 0;
      const tau = rt > s.reveal ? 0.16 : 0.5;
      s.reveal += (rt - s.reveal) * (1 - Math.exp(-raw / (still ? 0.05 : tau)));
      if (Math.abs(s.reveal - rt) < 0.001) s.reveal = rt;
      if (s.powerTarget < s.power) s.power = Math.max(0, s.power - raw / (still ? 0.05 : 0.2));
      else if (s.powerTarget > s.power) s.power = Math.min(1, s.power + raw / (still ? 0.05 : 0.55));

      let dip = 0;
      if (s.trans) {
        const t = s.trans; const p = (now - t.t0) / t.dur;
        if (t.warm) dip = 0.7 * Math.pow(Math.max(0, 1 - p), 2);
        else {
          if (p >= 0.5 && !t.swapped) { s.w = t.to.slice(); t.swapped = true; }
          dip = 0.8 * Math.sin(Math.PI * clamp(p, 0, 1));
        }
        if (p >= 1) s.trans = null;
      }

      scope.style.transform = `rotateY(${yaw.x.toFixed(3)}deg) rotateX(${pitch.x.toFixed(3)}deg)`;
      if (haze) haze.style.transform = `translate3d(${(-yaw.x * 4).toFixed(2)}px, ${(-pitch.x * 4).toFixed(2)}px, 0)`;

      const uReveal = s.reveal * s.power;
      const active = uReveal > 0.002 || lastU > 0.002 || dirty || s.trans;
      if (active && sceneReady !== undefined) {
        renderer.draw({
          time: still ? 0.3 : (now / 1000) % 1000,
          reveal: uReveal, dip,
          pal: s.pal, w: s.w,
          pan: [panX.x, panY.x],
          idle: s.mode === 'off' ? 0 : s.power,
        });
        lastU = uReveal; dirty = false;
      }
    };

    animId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('blur', onLeave);
    };
  }, []);

  const m = activeMode;
  const palName = activePal ? 'WHITE HOT' : 'IRONBOW';

  return f.jsxs("div", {
    className: `hero__stage ${m === 'off' ? 'is-off' : ''}`,
    "data-mode": m,
    children: [
      f.jsxs("div", {
        className: "stage",
        ref: stageRef,
        children: [
          f.jsx("div", { className: "haze", ref: hazeRef, "aria-hidden": "true" }),
          f.jsx("div", {
            className: "scope-fit is-live",
            ref: fitRef,
            children: f.jsxs("div", {
              className: "scope",
              ref: scopeRef,
              role: "group",
              "aria-label": "Interactive night vision scope",
              children: [
                f.jsx("div", { className: "s-shadow", "aria-hidden": "true" }),
                f.jsxs("div", {
                  className: "chin",
                  children: [
                    f.jsxs("div", {
                      className: "display",
                      ref: dModeRef,
                      "aria-hidden": "true",
                      children: [
                        f.jsx("b", { children: m === 'nvg' ? 'NVG' : m === 'thermal' ? 'THERMAL' : m === 'blend' ? 'FUSION' : 'STANDBY' }),
                        f.jsx("span", { children: m === 'nvg' ? 'AUTO GAIN' : m === 'thermal' ? palName : m === 'blend' ? 'NVG + THERMAL' : '' })
                      ]
                    }),
                    f.jsx("button", {
                      className: "pal",
                      ref: palBtnRef,
                      type: "button",
                      "aria-pressed": String(!!activePal),
                      "aria-label": `Thermal palette: ${activePal ? 'white hot' : 'ironbow'}. Activate to switch.`,
                      style: { opacity: (m === 'thermal' || m === 'blend') ? '1' : '.55' },
                      onClick: togglePal,
                      children: f.jsx("span", { children: "PAL" })
                    }),
                    f.jsx("div", {
                      className: "ctl",
                      style: { "--i": 0, "--c": "#ff5148" },
                      children: f.jsx("button", {
                        className: `key ${m === 'off' ? 'is-on' : ''}`,
                        type: "button",
                        "aria-pressed": String(m === 'off'),
                        "aria-label": "Power off",
                        onClick: () => setMode('off'),
                        children: "OFF"
                      })
                    }),
                    f.jsx("div", {
                      className: "ctl",
                      style: { "--i": 1, "--c": "#7dff7a" },
                      children: f.jsx("button", {
                        className: `key ${m === 'nvg' ? 'is-on' : ''}`,
                        type: "button",
                        "aria-pressed": String(m === 'nvg'),
                        "aria-label": "Night vision mode",
                        onClick: () => setMode('nvg'),
                        children: "NVG"
                      })
                    }),
                    f.jsx("div", {
                      className: "ctl",
                      style: { "--i": 2, "--c": "#ffb347" },
                      children: f.jsx("button", {
                        className: `key ${m === 'thermal' ? 'is-on' : ''}`,
                        type: "button",
                        "aria-pressed": String(m === 'thermal'),
                        "aria-label": "Thermal imaging mode",
                        onClick: () => setMode('thermal'),
                        children: "THERMAL"
                      })
                    }),
                    f.jsx("div", {
                      className: "ctl",
                      style: { "--i": 3, "--c": "#9be8ff" },
                      children: f.jsx("button", {
                        className: `key ${m === 'blend' ? 'is-on' : ''}`,
                        type: "button",
                        "aria-pressed": String(m === 'blend'),
                        "aria-label": "Night vision and thermal blend mode",
                        onClick: () => setMode('blend'),
                        children: "BLEND"
                      })
                    })
                  ]
                }),
                f.jsx("div", { className: "lens-slot", ref: slotRef }),
                f.jsx("svg", {
                  className: "reticle",
                  viewBox: "-100 -100 200 200",
                  "aria-hidden": "true",
                  children: f.jsxs("g", {
                    fill: "#000",
                    children: [
                      f.jsx("rect", { x: "-100", y: "-1.4", width: "70", height: "2.8" }),
                      f.jsx("rect", { x: "30", y: "-1.4", width: "70", height: "2.8" }),
                      f.jsx("rect", { x: "-1.4", y: "-100", width: "2.8", height: "70" }),
                      f.jsx("rect", { x: "-1.4", y: "30", width: "2.8", height: "70" }),
                      f.jsx("rect", { x: "-30", y: "-.22", width: "60", height: ".44" }),
                      f.jsx("rect", { x: "-.22", y: "-30", width: ".44", height: "60" }),
                      f.jsx("circle", { cx: "-24", cy: "0", r: ".9" }),
                      f.jsx("circle", { cx: "-18", cy: "0", r: ".9" }),
                      f.jsx("circle", { cx: "-12", cy: "0", r: ".9" }),
                      f.jsx("circle", { cx: "-6", cy: "0", r: ".9" }),
                      f.jsx("circle", { cx: "6", cy: "0", r: ".9" }),
                      f.jsx("circle", { cx: "12", cy: "0", r: ".9" }),
                      f.jsx("circle", { cx: "18", cy: "0", r: ".9" }),
                      f.jsx("circle", { cx: "24", cy: "0", r: ".9" }),
                      f.jsx("circle", { cx: "0", cy: "-24", r: ".9" }),
                      f.jsx("circle", { cx: "0", cy: "-18", r: ".9" }),
                      f.jsx("circle", { cx: "0", cy: "-12", r: ".9" }),
                      f.jsx("circle", { cx: "0", cy: "-6", r: ".9" }),
                      f.jsx("circle", { cx: "0", cy: "6", r: ".9" }),
                      f.jsx("circle", { cx: "0", cy: "12", r: ".9" }),
                      f.jsx("circle", { cx: "0", cy: "18", r: ".9" }),
                      f.jsx("circle", { cx: "0", cy: "24", r: ".9" })
                    ]
                  })
                }),
                f.jsx("div", { className: "bezel", "aria-hidden": "true" })
              ]
            })
          })
        ]
      }),
      f.jsxs("p", {
        className: "caption",
        children: [
          f.jsx("span", {
            className: "caption__mode",
            ref: capModeRef,
            role: "status",
            "aria-live": "polite",
            children: `Mode: ${MODES[m].name}`
          }),
          f.jsx("span", {
            className: "caption__hint",
            ref: capHintRef,
            children: m === 'off' ? 'Scope off. Press NVG, Thermal or Blend' : 'Move across the scope to scan'
          })
        ]
      })
    ]
  });
}
