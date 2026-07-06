import { makeNormal, makeRng } from "./rng";
import type { Mat, Vec } from "./matrix";

export interface Dataset2D {
  X: number[][]; // n x 2
  y: number[];   // 0/1 labels
  name: string;
}

// Two Gaussian clusters
export function gaussianClusters(n = 200, sep = 2.2, seed = 1): Dataset2D {
  const norm = makeNormal(seed);
  const rand = makeRng(seed + 7);
  const X: number[][] = [];
  const y: number[] = [];
  for (let i = 0; i < n; i++) {
    const cls = rand() < 0.5 ? 0 : 1;
    const cx = cls === 0 ? -sep / 2 : sep / 2;
    const cy = cls === 0 ? -sep / 2 : sep / 2;
    X.push([norm(cx, 1), norm(cy, 1)]);
    y.push(cls);
  }
  return { X, y, name: "Two Gaussians" };
}

// Concentric circles (nonlinear)
export function circles(n = 200, sep = 1.4, seed = 2): Dataset2D {
  const rand = makeRng(seed);
  const norm = makeNormal(seed + 1);
  const X: number[][] = [];
  const y: number[] = [];
  for (let i = 0; i < n; i++) {
    const cls = rand() < 0.5 ? 0 : 1;
    const r = cls === 0 ? 1 + 0.25 * norm() : sep + 1.5 + 0.25 * norm();
    const t = 2 * Math.PI * rand();
    X.push([r * Math.cos(t), r * Math.sin(t)]);
    y.push(cls);
  }
  return { X, y, name: "Circles" };
}

// Two moons
export function moons(n = 200, noise = 0.2, seed = 3): Dataset2D {
  const rand = makeRng(seed);
  const norm = makeNormal(seed + 1);
  const X: number[][] = [];
  const y: number[] = [];
  const half = Math.floor(n / 2);
  for (let i = 0; i < n; i++) {
    const cls = i < half ? 0 : 1;
    const t = Math.PI * rand();
    let x: number, yv: number;
    if (cls === 0) {
      x = Math.cos(t);
      yv = Math.sin(t);
    } else {
      x = 1 - Math.cos(t);
      yv = 0.5 - Math.sin(t);
    }
    X.push([x + noise * norm(), yv + noise * norm()]);
    y.push(cls);
  }
  return { X, y, name: "Two Moons" };
}

// True curve f(x) for bias-variance / spline / kernel demos
export function trueCurve(x: number) {
  return Math.sin(2 * x) + 0.4 * Math.cos(4 * x);
}

// Generate noisy 1D regression sample
export function regressionSample(n = 80, sigma = 0.4, seed = 5) {
  const rand = makeRng(seed);
  const norm = makeNormal(seed + 1);
  const xs: number[] = [];
  const ys: number[] = [];
  for (let i = 0; i < n; i++) {
    const x = -3 + 6 * rand();
    xs.push(x);
    ys.push(trueCurve(x) + sigma * norm());
  }
  // Sort by x for plotting
  const idx = xs.map((_, i) => i).sort((a, b) => xs[a] - xs[b]);
  return { x: idx.map((i) => xs[i]), y: idx.map((i) => ys[i]) };
}
