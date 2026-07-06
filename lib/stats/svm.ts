// Simple soft-margin SVM via PEGASOS (primal SGD).
// Uses parameterization aligned with ISLR Eq. 9.12-9.15:
//   max_{β,β0,M,ε} M  s.t. y_i(β0+β·x_i) ≥ M(1−ε_i),  Σε_i ≤ C, ε_i ≥ 0,  ||β||=1.
// Larger C ⇒ more slack budget ⇒ wider margin ⇒ bias↑, variance↓.
// We solve the equivalent primal:
//   min (λ/2)||w||² + (1/n)Σ max(0, 1 − y_i(w·x_i+b))
// with λ = 1/C_display.

export interface SVMFit {
  w: [number, number]; // weights for x1, x2
  b: number;
  C: number;           // ISLR slack budget (display)
  margin: number;      // M = 1/||w||
}

export function fitLinearSVM(
  X: number[][],
  y: number[], // labels in {0,1}; we map to ±1
  C: number,
  iters = 4000,
  seed = 1
): SVMFit {
  const n = X.length;
  const yp = y.map((v) => (v === 1 ? 1 : -1));
  const lambda = 1 / Math.max(C, 1e-3);
  let w0 = 0, w1 = 0, b = 0;

  // PEGASOS
  let s = seed >>> 0;
  function rand() {
    s = (s + 0x6D2B79F5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  for (let t = 1; t <= iters; t++) {
    const i = Math.floor(rand() * n);
    const eta = 1 / (lambda * t);
    const margin = yp[i] * (w0 * X[i][0] + w1 * X[i][1] + b);
    const shrink = 1 - eta * lambda;
    w0 *= shrink;
    w1 *= shrink;
    if (margin < 1) {
      w0 += eta * yp[i] * X[i][0];
      w1 += eta * yp[i] * X[i][1];
      b += eta * yp[i];
    }
  }

  const norm = Math.sqrt(w0 * w0 + w1 * w1) || 1e-9;
  return { w: [w0, w1], b, C, margin: 1 / norm };
}

// Compute ε_i values relative to the fitted margin
// y_i(w·x_i+b) ≥ M(1 − ε_i)  ⇒  ε_i = max(0, 1 − y_i(w·x_i+b)/M) but with our normalization
// Using the standard definition where ε_i = max(0, 1 - y_i(w·x_i+b)) (in units of normalized margin),
// we report regimes based on functional margin t_i = y_i(w·x_i+b):
//   ε_i = 0     ↔ t_i ≥ 1   (correct side of margin)
//   0 < ε_i ≤1  ↔ 0 ≤ t_i < 1 (margin violation, but correct side of hyperplane)
//   ε_i > 1     ↔ t_i < 0   (misclassified)
export function epsilonRegime(fit: SVMFit, x: [number, number], y: number): {
  eps: number;
  t: number;
  regime: "ok" | "margin" | "miss";
} {
  const yp = y === 1 ? 1 : -1;
  const t = yp * (fit.w[0] * x[0] + fit.w[1] * x[1] + fit.b);
  const eps = Math.max(0, 1 - t);
  let regime: "ok" | "margin" | "miss" = "ok";
  if (t < 0) regime = "miss";
  else if (t < 1) regime = "margin";
  return { eps, t, regime };
}
