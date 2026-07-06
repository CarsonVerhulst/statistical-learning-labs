// Lightweight CART for binary classification on 2D, sufficient for visualization.

export interface TreeNode {
  isLeaf: boolean;
  value?: number; // P(class=1) at this leaf
  splitFeature?: number;
  splitValue?: number;
  left?: TreeNode;
  right?: TreeNode;
}

function gini(y: number[]): number {
  if (y.length === 0) return 0;
  const p = y.reduce((a, b) => a + b, 0) / y.length;
  return 2 * p * (1 - p);
}

export function buildTree(
  X: number[][],
  y: number[],
  maxDepth = 4,
  minLeaf = 4,
  depth = 0
): TreeNode {
  if (depth >= maxDepth || y.length <= minLeaf || gini(y) < 1e-6) {
    const v = y.reduce((a, b) => a + b, 0) / Math.max(1, y.length);
    return { isLeaf: true, value: v };
  }
  let best: { f: number; v: number; score: number } | null = null;
  const baseGini = gini(y);
  const n = X.length;
  for (let f = 0; f < X[0].length; f++) {
    const sorted = X.map((row, i) => ({ x: row[f], y: y[i] })).sort((a, b) => a.x - b.x);
    for (let i = minLeaf; i < n - minLeaf; i++) {
      if (sorted[i].x === sorted[i - 1].x) continue;
      const split = (sorted[i].x + sorted[i - 1].x) / 2;
      const left = sorted.slice(0, i).map((p) => p.y);
      const right = sorted.slice(i).map((p) => p.y);
      const g = (left.length / n) * gini(left) + (right.length / n) * gini(right);
      const score = baseGini - g;
      if (!best || score > best.score) best = { f, v: split, score };
    }
  }
  if (!best || best.score <= 0) {
    const v = y.reduce((a, b) => a + b, 0) / Math.max(1, y.length);
    return { isLeaf: true, value: v };
  }
  const lIdx = X.map((row, i) => (row[best!.f] <= best!.v ? i : -1)).filter((i) => i >= 0);
  const rIdx = X.map((row, i) => (row[best!.f] > best!.v ? i : -1)).filter((i) => i >= 0);
  return {
    isLeaf: false,
    splitFeature: best.f,
    splitValue: best.v,
    left: buildTree(lIdx.map((i) => X[i]), lIdx.map((i) => y[i]), maxDepth, minLeaf, depth + 1),
    right: buildTree(rIdx.map((i) => X[i]), rIdx.map((i) => y[i]), maxDepth, minLeaf, depth + 1),
  };
}

export function predictTree(node: TreeNode, x: number[]): number {
  if (node.isLeaf) return node.value!;
  if (x[node.splitFeature!] <= node.splitValue!) return predictTree(node.left!, x);
  return predictTree(node.right!, x);
}
