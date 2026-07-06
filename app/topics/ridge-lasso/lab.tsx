"use client";
import { useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Plot } from "@/components/plot";
import { ridge, lasso } from "@/lib/stats/models";
import { fmt } from "@/lib/utils";
import { makeNormal, makeRng, linspace } from "@/lib/stats/rng";

// True coefficients: 4 strong, 2 weak, 4 zero
const TRUE_BETA = [3, 2.2, -1.8, 1.5, 0.6, -0.4, 0, 0, 0, 0];
const P = TRUE_BETA.length;

function generateData(n = 80, seed = 11) {
  const norm = makeNormal(seed);
  const rand = makeRng(seed + 1);
  const X: number[][] = [];
  const y: number[] = [];
  for (let i = 0; i < n; i++) {
    const row = Array.from({ length: P }, () => norm());
    // Add a little correlation
    row[1] = 0.7 * row[0] + 0.5 * row[1];
    row[3] = 0.5 * row[2] + 0.7 * row[3];
    let yi = 0;
    for (let j = 0; j < P; j++) yi += TRUE_BETA[j] * row[j];
    yi += 0.6 * norm();
    void rand;
    X.push(row);
    y.push(yi);
  }
  return { X, y };
}

const DATA = generateData(120, 11);
const LAMBDAS = linspace(-2, 3, 40).map((v) => Math.pow(10, v));

const RIDGE_PATHS = LAMBDAS.map((l) => ridge(DATA.X, DATA.y, l));
const LASSO_PATHS = LAMBDAS.map((l) => lasso(DATA.X, DATA.y, l, 400, 1e-7));

const COLOR_PALETTE = [
  "hsl(217,91%,60%)", "hsl(271,91%,65%)", "hsl(0,84%,60%)", "hsl(38,92%,50%)",
  "hsl(142,71%,45%)", "hsl(189,94%,43%)", "hsl(330,81%,60%)", "hsl(48,96%,53%)",
  "hsl(173,80%,40%)", "hsl(252,83%,67%)",
];

export function RidgeLassoLab() {
  const [logLambda, setLogLambda] = useState(0);
  const lambda = Math.pow(10, logLambda);

  const ridgeBeta = useMemo(() => ridge(DATA.X, DATA.y, lambda), [lambda]);
  const lassoBeta = useMemo(() => lasso(DATA.X, DATA.y, lambda, 400, 1e-7), [lambda]);

  const lassoNonZero = lassoBeta.filter((b) => Math.abs(b) > 1e-6).length;

  return (
    <div className="space-y-4">
      <Card>
        <CardContent className="pt-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            <Slider
              label="log₁₀ λ"
              value={logLambda}
              onChange={setLogLambda}
              min={-2}
              max={3}
              step={0.05}
              format={(v) => `${v.toFixed(2)} → λ=${fmt(Math.pow(10, v), 2)}`}
            />
            <div className="flex items-center gap-2 self-end">
              <Badge variant="brand">Ridge non-zero: {ridgeBeta.filter((b) => Math.abs(b) > 1e-6).length}/{P}</Badge>
              <Badge variant="success">Lasso non-zero: {lassoNonZero}/{P}</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <CardContent className="pt-5">
            <div className="text-sm font-semibold mb-2">Ridge — coefficient paths</div>
            <Plot
              height={300}
              data={[
                ...Array.from({ length: P }, (_, j) => ({
                  x: LAMBDAS,
                  y: RIDGE_PATHS.map((b) => b[j]),
                  type: "scatter" as const,
                  mode: "lines" as const,
                  name: `β${j + 1}${TRUE_BETA[j] === 0 ? " (true=0)" : ""}`,
                  line: { color: COLOR_PALETTE[j], width: TRUE_BETA[j] === 0 ? 1.2 : 2 },
                })),
                {
                  x: [lambda, lambda], y: [-4, 4],
                  type: "scatter" as const, mode: "lines" as const,
                  line: { color: "hsl(38,92%,50%)", width: 1.5 },
                  showlegend: false,
                  name: "current",
                },
              ]}
              layout={{
                xaxis: { type: "log", title: { text: "λ" }, autorange: true },
                yaxis: { title: { text: "β̂" }, range: [-4, 4] },
                showlegend: false,
              }}
            />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-5">
            <div className="text-sm font-semibold mb-2">Lasso — coefficient paths</div>
            <Plot
              height={300}
              data={[
                ...Array.from({ length: P }, (_, j) => ({
                  x: LAMBDAS,
                  y: LASSO_PATHS.map((b) => b[j]),
                  type: "scatter" as const,
                  mode: "lines" as const,
                  name: `β${j + 1}${TRUE_BETA[j] === 0 ? " (true=0)" : ""}`,
                  line: { color: COLOR_PALETTE[j], width: TRUE_BETA[j] === 0 ? 1.2 : 2 },
                })),
                {
                  x: [lambda, lambda], y: [-4, 4],
                  type: "scatter" as const, mode: "lines" as const,
                  line: { color: "hsl(38,92%,50%)", width: 1.5 },
                  showlegend: false,
                  name: "current",
                },
              ]}
              layout={{
                xaxis: { type: "log", title: { text: "λ" }, autorange: true },
                yaxis: { title: { text: "β̂" }, range: [-4, 4] },
                showlegend: false,
              }}
            />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="pt-5">
          <div className="text-sm font-semibold mb-3">Coefficients at current λ</div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs">
            {Array.from({ length: P }, (_, j) => (
              <div key={j} className="rounded-md border border-border p-2 space-y-1">
                <div className="text-muted-foreground font-mono">β{j + 1}<span className="ml-1 text-[10px]">true: {TRUE_BETA[j]}</span></div>
                <div className="flex justify-between">
                  <span className="text-blue-500">R</span>
                  <span className="font-mono">{fmt(ridgeBeta[j], 2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-emerald-500">L</span>
                  <span className={`font-mono ${Math.abs(lassoBeta[j]) < 1e-6 ? "text-muted-foreground" : ""}`}>{fmt(lassoBeta[j], 2)}</span>
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-3">
            Notice as you push λ up, lasso (green) zeros the weakest coefficients first; ridge (blue) shrinks them all but never to zero.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
