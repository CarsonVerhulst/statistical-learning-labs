import { type Mat, type Vec, transpose, matmul } from "./matrix";

// 2x2 PCA via closed-form eigen
export function pca2(X: Mat): { eigvals: Vec; eigvecs: Mat; mean: Vec } {
  const n = X.length;
  const mean = [0, 0];
  for (const r of X) { mean[0] += r[0]; mean[1] += r[1]; }
  mean[0] /= n; mean[1] /= n;
  let s00 = 0, s01 = 0, s11 = 0;
  for (const r of X) {
    const a = r[0] - mean[0], b = r[1] - mean[1];
    s00 += a * a; s01 += a * b; s11 += b * b;
  }
  const c = s00 / (n - 1), d = s01 / (n - 1), e = s11 / (n - 1);
  const tr = c + e, det = c * e - d * d;
  const disc = Math.sqrt(Math.max(0, (tr / 2) ** 2 - det));
  const l1 = tr / 2 + disc, l2 = tr / 2 - disc;
  function evec(l: number): Vec {
    if (Math.abs(d) > 1e-9) {
      const v = [l - e, d];
      const n2 = Math.hypot(v[0], v[1]);
      return [v[0] / n2, v[1] / n2];
    }
    return c >= e ? [1, 0] : [0, 1];
  }
  const v1 = evec(l1), v2 = evec(l2);
  return { eigvals: [l1, l2], eigvecs: [v1, v2], mean };
}

// Generic PCA via Jacobi eigen-decomposition for small symmetric matrices
function jacobi(A: Mat, maxIter = 200, tol = 1e-10): { vals: Vec; vecs: Mat } {
  const n = A.length;
  const M = A.map((r) => r.slice());
  const V: Mat = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => (i === j ? 1 : 0))
  );
  for (let it = 0; it < maxIter; it++) {
    // find largest off-diagonal
    let p = 0, q = 1, max = 0;
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
      if (Math.abs(M[i][j]) > max) { max = Math.abs(M[i][j]); p = i; q = j; }
    }
    if (max < tol) break;
    const theta = (M[q][q] - M[p][p]) / (2 * M[p][q]);
    const t = Math.sign(theta) / (Math.abs(theta) + Math.sqrt(theta * theta + 1));
    const c = 1 / Math.sqrt(t * t + 1);
    const s = t * c;
    const Mpp = M[p][p], Mqq = M[q][q], Mpq = M[p][q];
    M[p][p] = c * c * Mpp - 2 * s * c * Mpq + s * s * Mqq;
    M[q][q] = s * s * Mpp + 2 * s * c * Mpq + c * c * Mqq;
    M[p][q] = M[q][p] = 0;
    for (let i = 0; i < n; i++) {
      if (i !== p && i !== q) {
        const Mip = M[i][p], Miq = M[i][q];
        M[i][p] = M[p][i] = c * Mip - s * Miq;
        M[i][q] = M[q][i] = s * Mip + c * Miq;
      }
    }
    for (let i = 0; i < n; i++) {
      const Vip = V[i][p], Viq = V[i][q];
      V[i][p] = c * Vip - s * Viq;
      V[i][q] = s * Vip + c * Viq;
    }
  }
  const vals = M.map((row, i) => row[i]);
  // sort by descending eigenvalue
  const idx = vals.map((_, i) => i).sort((a, b) => vals[b] - vals[a]);
  const sortedVals = idx.map((i) => vals[i]);
  const sortedVecs = V.map((row) => idx.map((i) => row[i]));
  return { vals: sortedVals, vecs: sortedVecs };
}

export function pcaFull(X: Mat): { eigvals: Vec; eigvecs: Mat; mean: Vec; pve: Vec } {
  const n = X.length, p = X[0].length;
  const mean = new Array(p).fill(0);
  for (const r of X) for (let j = 0; j < p; j++) mean[j] += r[j];
  for (let j = 0; j < p; j++) mean[j] /= n;
  const Xc: Mat = X.map((r) => r.map((v, j) => v - mean[j]));
  const Xt = transpose(Xc);
  const C = matmul(Xt, Xc);
  for (let i = 0; i < p; i++) for (let j = 0; j < p; j++) C[i][j] /= Math.max(1, n - 1);
  const { vals, vecs } = jacobi(C);
  const totVar = vals.reduce((a, b) => a + Math.max(0, b), 0);
  const pve = vals.map((v) => Math.max(0, v) / Math.max(1e-12, totVar));
  return { eigvals: vals, eigvecs: vecs, mean, pve };
}

export function project(X: Mat, eigvecs: Mat, mean: Vec, m: number): Mat {
  return X.map((row) => {
    const out = new Array(m).fill(0);
    for (let k = 0; k < m; k++) {
      let s = 0;
      for (let j = 0; j < row.length; j++) s += (row[j] - mean[j]) * eigvecs[j][k];
      out[k] = s;
    }
    return out;
  });
}
