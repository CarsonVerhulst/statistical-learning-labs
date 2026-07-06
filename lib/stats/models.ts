import { eye, matmul, matVec, solve, transpose, type Mat, type Vec } from "./matrix";

// =========================
// Ridge regression (closed form)
// β̂ = (X'X + λI)⁻¹ X'y
// Assumes X already centered/standardized; intercept handled separately.
// =========================
export function ridge(X: Mat, y: Vec, lambda: number): Vec {
  const Xt = transpose(X);
  const XtX = matmul(Xt, X);
  const p = XtX.length;
  const I = eye(p);
  for (let i = 0; i < p; i++) for (let j = 0; j < p; j++) XtX[i][j] += lambda * I[i][j];
  const Xty = matVec(Xt, y);
  return solve(XtX, Xty);
}

export function ols(X: Mat, y: Vec): Vec {
  return ridge(X, y, 0);
}

// =========================
// Lasso via coordinate descent (standardized predictors)
// =========================
export function lasso(X: Mat, y: Vec, lambda: number, iter = 200, tol = 1e-6): Vec {
  const n = X.length;
  const p = X[0].length;
  const beta = new Array(p).fill(0);
  const colNorm = new Array(p).fill(0);
  for (let j = 0; j < p; j++) {
    let s = 0;
    for (let i = 0; i < n; i++) s += X[i][j] * X[i][j];
    colNorm[j] = s;
  }
  // residuals r = y - Xβ (start at y)
  const r = y.slice();
  for (let it = 0; it < iter; it++) {
    let maxDelta = 0;
    for (let j = 0; j < p; j++) {
      let rho = 0;
      for (let i = 0; i < n; i++) rho += X[i][j] * (r[i] + X[i][j] * beta[j]);
      // soft threshold
      let bj: number;
      if (rho > lambda) bj = (rho - lambda) / colNorm[j];
      else if (rho < -lambda) bj = (rho + lambda) / colNorm[j];
      else bj = 0;
      const d = bj - beta[j];
      if (d !== 0) {
        for (let i = 0; i < n; i++) r[i] -= X[i][j] * d;
        if (Math.abs(d) > maxDelta) maxDelta = Math.abs(d);
        beta[j] = bj;
      }
    }
    if (maxDelta < tol) break;
  }
  return beta;
}

// =========================
// KNN classifier (2D for visuals)
// =========================
export function knnPredict(X: Mat, y: Vec, x0: Vec, K: number): number {
  const dists: { d: number; cls: number }[] = X.map((row, i) => {
    let s = 0;
    for (let j = 0; j < row.length; j++) s += (row[j] - x0[j]) ** 2;
    return { d: s, cls: y[i] };
  });
  dists.sort((a, b) => a.d - b.d);
  const top = dists.slice(0, K);
  // Probability of class 1
  const p1 = top.reduce((s, t) => s + t.cls, 0) / K;
  return p1; // return prob; classify by 0.5 threshold
}

// =========================
// LDA / QDA on 2D — fit and produce posterior surface
// =========================
export interface DiscriminantFit {
  mu: Mat;          // K x 2
  Sigma: Mat[];     // length K (each 2x2) for QDA, or single shared for LDA
  prior: Vec;
  shared: boolean;
}

function classMean(X: Mat, y: Vec, k: number): Vec {
  const dim = X[0].length;
  const m = new Array(dim).fill(0);
  let n = 0;
  for (let i = 0; i < X.length; i++) {
    if (y[i] === k) {
      for (let j = 0; j < dim; j++) m[j] += X[i][j];
      n++;
    }
  }
  return m.map((v) => v / Math.max(1, n));
}

function classCov(X: Mat, y: Vec, k: number, mu: Vec): Mat {
  const dim = X[0].length;
  const cov = [
    [0, 0],
    [0, 0],
  ];
  let n = 0;
  for (let i = 0; i < X.length; i++) {
    if (y[i] === k) {
      const dx = X[i][0] - mu[0];
      const dy = X[i][1] - mu[1];
      cov[0][0] += dx * dx;
      cov[0][1] += dx * dy;
      cov[1][0] += dx * dy;
      cov[1][1] += dy * dy;
      n++;
    }
  }
  const dof = Math.max(1, n - 1);
  for (let i = 0; i < dim; i++) for (let j = 0; j < dim; j++) cov[i][j] /= dof;
  return cov;
}

export function fitDiscriminant(X: Mat, y: Vec, shared: boolean): DiscriminantFit {
  const classes = Array.from(new Set(y)).sort();
  const mu = classes.map((k) => classMean(X, y, k));
  const sigmas = classes.map((k, idx) => classCov(X, y, k, mu[idx]));
  if (shared) {
    // pooled
    const pooled = [
      [0, 0],
      [0, 0],
    ];
    let totalN = 0;
    classes.forEach((k, idx) => {
      const nk = y.filter((v) => v === k).length;
      totalN += nk;
      const sk = sigmas[idx];
      for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) pooled[i][j] += (nk - 1) * sk[i][j];
    });
    const dof = Math.max(1, totalN - classes.length);
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) pooled[i][j] /= dof;
    return {
      mu, Sigma: classes.map(() => pooled), shared: true,
      prior: classes.map((k) => y.filter((v) => v === k).length / y.length),
    };
  }
  return {
    mu, Sigma: sigmas, shared: false,
    prior: classes.map((k) => y.filter((v) => v === k).length / y.length),
  };
}

function inv2(m: Mat): { inv: Mat; det: number } {
  const det = m[0][0] * m[1][1] - m[0][1] * m[1][0];
  const inv = [
    [m[1][1] / det, -m[0][1] / det],
    [-m[1][0] / det, m[0][0] / det],
  ];
  return { inv, det };
}

export function discriminantPosterior(fit: DiscriminantFit, x0: Vec): number {
  // returns P(Y=1 | x) for binary case
  const logs = fit.mu.map((mk, k) => {
    const { inv, det } = inv2(fit.Sigma[k]);
    const dx = [x0[0] - mk[0], x0[1] - mk[1]];
    const quad = dx[0] * (inv[0][0] * dx[0] + inv[0][1] * dx[1])
               + dx[1] * (inv[1][0] * dx[0] + inv[1][1] * dx[1]);
    return -0.5 * Math.log(Math.max(det, 1e-12)) - 0.5 * quad + Math.log(fit.prior[k]);
  });
  // softmax
  const m = Math.max(...logs);
  const exps = logs.map((l) => Math.exp(l - m));
  const s = exps.reduce((a, b) => a + b, 0);
  return exps[1] / s;
}

// =========================
// Logistic — single predictor for sigmoid plot
// =========================
export function sigmoid(z: number) {
  return 1 / (1 + Math.exp(-z));
}

// =========================
// Kernel smoother (Nadaraya-Watson, Gaussian kernel)
// =========================
export function kernelSmoother(xs: number[], ys: number[], h: number) {
  return (x0: number) => {
    let num = 0, den = 0;
    for (let i = 0; i < xs.length; i++) {
      const u = (x0 - xs[i]) / h;
      const w = Math.exp(-0.5 * u * u);
      num += w * ys[i];
      den += w;
    }
    return den === 0 ? 0 : num / den;
  };
}

// =========================
// Polynomial fit (least squares via design matrix)
// =========================
export function polyFit(xs: number[], ys: number[], degree: number): Vec {
  const n = xs.length;
  const X: Mat = xs.map((x) => {
    const row = [1];
    for (let d = 1; d <= degree; d++) row.push(row[d - 1] * x);
    return row;
  });
  return ols(X, ys);
}

export function polyPredict(beta: Vec, x: number): number {
  let s = 0, p = 1;
  for (let i = 0; i < beta.length; i++) {
    s += beta[i] * p;
    p *= x;
  }
  return s;
}
