export type Mat = number[][];
export type Vec = number[];

export function zeros(r: number, c: number): Mat {
  return Array.from({ length: r }, () => new Array(c).fill(0));
}

export function eye(n: number): Mat {
  const m = zeros(n, n);
  for (let i = 0; i < n; i++) m[i][i] = 1;
  return m;
}

export function transpose(A: Mat): Mat {
  const r = A.length, c = A[0].length;
  const T = zeros(c, r);
  for (let i = 0; i < r; i++) for (let j = 0; j < c; j++) T[j][i] = A[i][j];
  return T;
}

export function matmul(A: Mat, B: Mat): Mat {
  const ar = A.length, ac = A[0].length, bc = B[0].length;
  const C = zeros(ar, bc);
  for (let i = 0; i < ar; i++) {
    for (let k = 0; k < ac; k++) {
      const aik = A[i][k];
      for (let j = 0; j < bc; j++) C[i][j] += aik * B[k][j];
    }
  }
  return C;
}

export function matVec(A: Mat, x: Vec): Vec {
  const r = A.length, c = A[0].length;
  const y = new Array(r).fill(0);
  for (let i = 0; i < r; i++) {
    let s = 0;
    for (let j = 0; j < c; j++) s += A[i][j] * x[j];
    y[i] = s;
  }
  return y;
}

// Solve Ax = b via Gaussian elimination with partial pivoting (small systems only)
export function solve(A: Mat, b: Vec): Vec {
  const n = A.length;
  const M: Mat = A.map((row, i) => [...row, b[i]]);
  for (let i = 0; i < n; i++) {
    let pivot = i;
    for (let r = i + 1; r < n; r++) if (Math.abs(M[r][i]) > Math.abs(M[pivot][i])) pivot = r;
    if (pivot !== i) [M[i], M[pivot]] = [M[pivot], M[i]];
    const piv = M[i][i];
    if (Math.abs(piv) < 1e-12) throw new Error("Singular matrix");
    for (let r = i + 1; r < n; r++) {
      const f = M[r][i] / piv;
      for (let c = i; c <= n; c++) M[r][c] -= f * M[i][c];
    }
  }
  const x = new Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    let s = M[i][n];
    for (let j = i + 1; j < n; j++) s -= M[i][j] * x[j];
    x[i] = s / M[i][i];
  }
  return x;
}

export function mean(v: Vec) {
  return v.reduce((a, b) => a + b, 0) / v.length;
}

export function sd(v: Vec) {
  const m = mean(v);
  return Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / Math.max(1, v.length - 1));
}

export function standardize(X: Mat): { Z: Mat; mu: Vec; sigma: Vec } {
  const n = X.length, p = X[0].length;
  const mu = new Array(p).fill(0);
  const sigma = new Array(p).fill(0);
  for (let j = 0; j < p; j++) {
    let s = 0;
    for (let i = 0; i < n; i++) s += X[i][j];
    mu[j] = s / n;
    let v = 0;
    for (let i = 0; i < n; i++) v += (X[i][j] - mu[j]) ** 2;
    sigma[j] = Math.sqrt(v / Math.max(1, n - 1)) || 1;
  }
  const Z = zeros(n, p);
  for (let i = 0; i < n; i++) for (let j = 0; j < p; j++) Z[i][j] = (X[i][j] - mu[j]) / sigma[j];
  return { Z, mu, sigma };
}
