// Morph targets for the background point cloud. Each target is one shape the same points re-form into.
// 0 speaking sphere (hero), 1 topic clusters (research), 2 voice waveform (experience),
// 3 torus knot (projects), 4 a sheet of paper (CV). Stage 5 reuses the sphere (contact).

export interface Targets {
  sphere: Float32Array;
  clusters: Float32Array;
  wave: Float32Array;
  knot: Float32Array;
  page: Float32Array;
  cluster: Float32Array;
  rand: Float32Array;
}

type Vec3 = [number, number, number];

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const gaussian = (rnd: () => number) => {
  let u = 0;
  while (u === 0) u = rnd();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rnd());
};

const rotX = ([x, y, z]: Vec3, a: number): Vec3 => [x, y * Math.cos(a) - z * Math.sin(a), y * Math.sin(a) + z * Math.cos(a)];
const rotY = ([x, y, z]: Vec3, a: number): Vec3 => [x * Math.cos(a) + z * Math.sin(a), y, -x * Math.sin(a) + z * Math.cos(a)];
const rotZ = ([x, y, z]: Vec3, a: number): Vec3 => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a), z];
const sub = (a: Vec3, b: Vec3): Vec3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a: Vec3, b: Vec3): Vec3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a: Vec3): Vec3 => {
  const l = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};

const pickWeighted = (cum: number[], r: number) => {
  const total = cum[cum.length - 1];
  const x = r * total;
  let i = 0;
  while (i < cum.length - 1 && cum[i] < x) i++;
  return i;
};

const CLUSTER_CENTERS: Vec3[] = [
  [-1.2, 0.95, 0.25],
  [0.35, 1.3, -0.45],
  [1.4, 0.5, 0.3],
  [-0.15, 0.05, 0.85],
  [1.15, -0.85, -0.35],
  [-1.3, -0.6, -0.45],
  [0.1, -1.3, 0.3],
];

export function buildTargets(count: number): Targets {
  const rnd = mulberry32(20270104);
  const sphere = new Float32Array(count * 3);
  const clusters = new Float32Array(count * 3);
  const wave = new Float32Array(count * 3);
  const knot = new Float32Array(count * 3);
  const page = new Float32Array(count * 3);
  const cluster = new Float32Array(count);
  const rand = new Float32Array(count * 4);
  const put = (arr: Float32Array, i: number, p: Vec3) => {
    arr[i * 3] = p[0];
    arr[i * 3 + 1] = p[1];
    arr[i * 3 + 2] = p[2];
  };

  // 0. Sphere: an even Fibonacci shell with a faint core.
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - ((i + 0.5) / count) * 2;
    const r = Math.sqrt(1 - y * y);
    const th = golden * i;
    let rad = 1.55 * (1 + gaussian(rnd) * 0.012);
    if (rnd() < 0.12) rad = 1.55 * Math.cbrt(rnd()) * 0.9;
    put(sphere, i, [Math.cos(th) * r * rad, y * rad, Math.sin(th) * r * rad]);
  }

  // 1. Seven anisotropic clusters, one per research interest, plus scattered "unlabelled" points.
  const weights = [1.25, 1.1, 1.0, 0.95, 0.9, 1.05, 0.85];
  const cum: number[] = [];
  weights.reduce((acc, w) => (cum.push(acc + w), acc + w), 0);
  const spreads = CLUSTER_CENTERS.map((): Vec3 => [0.16 + rnd() * 0.16, 0.13 + rnd() * 0.13, 0.13 + rnd() * 0.13]);
  const turns = CLUSTER_CENTERS.map((): Vec3 => [rnd() * Math.PI, rnd() * Math.PI, rnd() * Math.PI]);
  for (let i = 0; i < count; i++) {
    let p: Vec3;
    let c: number;
    if (rnd() < 0.07) {
      const d = norm([gaussian(rnd), gaussian(rnd), gaussian(rnd)]);
      const rr = 2.3 * Math.cbrt(rnd());
      p = [d[0] * rr, d[1] * rr, d[2] * rr];
      let best = Infinity;
      c = 0;
      CLUSTER_CENTERS.forEach((ctr, k) => {
        const dd = Math.hypot(...sub(p, ctr));
        if (dd < best) {
          best = dd;
          c = k;
        }
      });
    } else {
      c = pickWeighted(cum, rnd());
      const s = spreads[c];
      let local: Vec3 = [gaussian(rnd) * s[0], gaussian(rnd) * s[1], gaussian(rnd) * s[2]];
      local = rotZ(rotY(rotX(local, turns[c][0]), turns[c][1]), turns[c][2]);
      const ctr = CLUSTER_CENTERS[c];
      p = [ctr[0] + local[0], ctr[1] + local[1], ctr[2] + local[2]];
    }
    put(clusters, i, p);
    cluster[i] = c;
  }

  // 2. A voice waveform: bars whose heights follow four "syllables", twisted into a ribbon.
  const bars = 96;
  const x0 = -2.05;
  const width = 4.1;
  const barW = width / bars;
  const bumps: Vec3[] = [
    [-1.65, 0.5, 1.0],
    [-0.6, 0.42, 0.8],
    [0.35, 0.5, 1.1],
    [1.45, 0.45, 0.85],
  ];
  const heights: number[] = [];
  let prev = 0.5;
  for (let b = 0; b < bars; b++) {
    const x = x0 + (b + 0.5) * barW;
    let env = 0.1;
    for (const [c, w, h] of bumps) env += h * Math.exp(-((x - c) ** 2) / (2 * w * w));
    const n = 0.6 * rnd() + 0.4 * prev;
    prev = n;
    heights.push(Math.min(1.2, env * (0.3 + 0.85 * n)));
  }
  const barCum: number[] = [];
  heights.reduce((acc, h) => (barCum.push(acc + h + 0.04), acc + h + 0.04), 0);
  for (let i = 0; i < count; i++) {
    const b = pickWeighted(barCum, rnd());
    const x = x0 + (b + 0.5) * barW + (rnd() - 0.5) * barW * 0.5;
    const y = (rnd() * 2 - 1) * heights[b];
    let p: Vec3 = [x, y, (rnd() - 0.5) * 0.16];
    p = rotX(p, x * 0.32);
    p[2] += 0.45 * Math.cos(x * 0.62) - 0.25;
    put(wave, i, rotY(p, -0.22));
  }

  // 3. A (2,3) torus knot drawn as a tube surface.
  const curve = (t: number): Vec3 => {
    const r = 2 + Math.cos(3 * t);
    return [r * Math.cos(2 * t) * 0.5, r * Math.sin(2 * t) * 0.5, Math.sin(3 * t) * 0.55];
  };
  for (let i = 0; i < count; i++) {
    const t = rnd() * Math.PI * 2;
    const c = curve(t);
    const tangent = norm(sub(curve(t + 0.001), curve(t - 0.001)));
    let n = cross(tangent, [0, 0, 1]);
    if (Math.hypot(...n) < 1e-3) n = cross(tangent, [0, 1, 0]);
    n = norm(n);
    const b = cross(tangent, n);
    const a = rnd() * Math.PI * 2;
    const rr = 0.2 * (0.85 + 0.15 * Math.sqrt(rnd()));
    let p: Vec3 = [
      c[0] + (n[0] * Math.cos(a) + b[0] * Math.sin(a)) * rr,
      c[1] + (n[1] * Math.cos(a) + b[1] * Math.sin(a)) * rr,
      c[2] + (n[2] * Math.cos(a) + b[2] * Math.sin(a)) * rr,
    ];
    p = rotZ(rotX(p, 0.55), 0.2);
    put(knot, i, p);
  }

  // 4. An A4 sheet: a name bar, contact lines, then section headings with lines of text.
  const W = 2.1;
  const H = 2.97;
  const m = 0.2;
  const left = -W / 2 + m;
  const right = W / 2 - m;
  const cw = right - left;
  const segs: { x0: number; x1: number; y: number; t: number; w: number }[] = [];
  let y = H / 2 - m - 0.06;
  segs.push({ x0: left, x1: left + cw * 0.55, y, t: 0.12, w: 3.2 });
  y -= 0.17;
  segs.push({ x0: left, x1: left + cw * 0.92, y, t: 0.026, w: 1 });
  y -= 0.07;
  segs.push({ x0: left, x1: left + cw * 0.7, y, t: 0.026, w: 1 });
  y -= 0.2;
  while (y > -H / 2 + m + 0.05) {
    segs.push({ x0: left, x1: left + cw * (0.3 + rnd() * 0.2), y, t: 0.05, w: 1.6 });
    y -= 0.035;
    segs.push({ x0: left, x1: right, y, t: 0.006, w: 0.6 });
    y -= 0.085;
    const lines = 2 + Math.floor(rnd() * 3);
    for (let k = 0; k < lines && y > -H / 2 + m; k++) {
      const len = k === lines - 1 ? 0.45 + rnd() * 0.35 : 0.85 + rnd() * 0.15;
      segs.push({ x0: left + 0.06, x1: left + 0.06 + (cw - 0.06) * len, y, t: 0.022, w: 1 });
      y -= 0.075;
    }
    y -= 0.08;
  }
  const segCum: number[] = [];
  segs.reduce((acc, s) => {
    const v = acc + (s.x1 - s.x0) * Math.sqrt(s.t / 0.022) * s.w;
    segCum.push(v);
    return v;
  }, 0);
  for (let i = 0; i < count; i++) {
    const r = rnd();
    let px: number;
    let py: number;
    if (r < 0.06) {
      const e = rnd() * 2 * (W + H);
      if (e < W) [px, py] = [-W / 2 + e, H / 2];
      else if (e < W + H) [px, py] = [W / 2, H / 2 - (e - W)];
      else if (e < 2 * W + H) [px, py] = [W / 2 - (e - W - H), -H / 2];
      else [px, py] = [-W / 2, -H / 2 + (e - 2 * W - H)];
    } else if (r < 0.16) {
      px = (rnd() - 0.5) * W;
      py = (rnd() - 0.5) * H;
    } else {
      const s = segs[pickWeighted(segCum, rnd())];
      px = s.x0 + rnd() * (s.x1 - s.x0);
      py = s.y + (rnd() - 0.5) * s.t;
    }
    let p: Vec3 = [px, py, 0.12 * Math.sin((px / W + 0.5) * Math.PI) - 0.06];
    p = rotX(rotY(p, -0.38), 0.1);
    put(page, i, p);
  }

  for (let i = 0; i < count * 4; i++) rand[i] = rnd();

  return { sphere, clusters, wave, knot, page, cluster, rand };
}
