"use client";
import { useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Plot } from "@/components/plot";
import { fmt } from "@/lib/utils";
import { polyFit, polyPredict } from "@/lib/stats/models";
import { trueCurve } from "@/lib/stats/datasets";
import { makeNormal, makeRng, linspace } from "@/lib/stats/rng";

const X_GRID = linspace(-3, 3, 60);
const SIGMA = 0.4;

interface SimResult {
  degree: number;
  bias2: number;
  variance: number;
  totalMSE: number;
}

function simulateBiasVariance(maxDegree = 14, reps = 80, n = 60): SimResult[] {
  const fTrue = X_GRID.map(trueCurve);
  const out: SimResult[] = [];
  for (let d = 1; d <= maxDegree; d++) {
    const preds: number[][] = [];
    for (let r = 0; r < reps; r++) {
      const rand = makeRng(1000 + r * 31 + d);
      const norm = makeNormal(2000 + r * 17 + d);
      const xs: number[] = [];
      const ys: number[] = [];
      for (let i = 0; i < n; i++) {
        const x = -3 + 6 * rand();
        xs.push(x);
        ys.push(trueCurve(x) + SIGMA * norm());
      }
      try {
        const beta = polyFit(xs, ys, d);
        preds.push(X_GRID.map((x) => polyPredict(beta, x)));
      } catch {
        preds.push(X_GRID.map(() => 0));
      }
    }
    let bias2 = 0, variance = 0;
    for (let i = 0; i < X_GRID.length; i++) {
      const mean = preds.reduce((s, p) => s + p[i], 0) / preds.length;
      bias2 += (mean - fTrue[i]) ** 2;
      variance += preds.reduce((s, p) => s + (p[i] - mean) ** 2, 0) / preds.length;
    }
    bias2 /= X_GRID.length;
    variance /= X_GRID.length;
    out.push({ degree: d, bias2, variance, totalMSE: bias2 + variance + SIGMA * SIGMA });
  }
  return out;
}

function sampleData(d: number, seed = 42, n = 60) {
  const rand = makeRng(seed);
  const norm = makeNormal(seed + 1);
  const xs: number[] = [];
  const ys: number[] = [];
  for (let i = 0; i < n; i++) {
    const x = -3 + 6 * rand();
    xs.push(x);
    ys.push(trueCurve(x) + SIGMA * norm());
  }
  return { xs, ys, beta: polyFit(xs, ys, d) };
}

export function BiasVarianceLab() {
  const [degree, setDegree] = useState(5);
  const sim = useMemo(() => simulateBiasVariance(14, 60, 60), []);
  const sample = useMemo(() => sampleData(degree, 42, 60), [degree]);
  const fitGrid = useMemo(() => X_GRID.map((x) => polyPredict(sample.beta, x)), [sample]);

  const cur = sim[degree - 1] ?? sim[sim.length - 1];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <Card className="lg:col-span-2">
        <CardContent className="pt-5">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm font-semibold">Bias² · Variance · Test MSE vs flexibility</div>
            <Badge variant="brand" className="font-mono">degree = {degree}</Badge>
          </div>
          <Plot
            height={300}
            data={[
              {
                x: sim.map((s) => s.degree),
                y: sim.map((s) => s.bias2),
                type: "scatter",
                mode: "lines",
                name: "Bias²",
                line: { color: "hsl(0,84%,60%)", width: 2.5 },
              },
              {
                x: sim.map((s) => s.degree),
                y: sim.map((s) => s.variance),
                type: "scatter",
                mode: "lines",
                name: "Variance",
                line: { color: "hsl(217,91%,60%)", width: 2.5 },
              },
              {
                x: sim.map((s) => s.degree),
                y: sim.map((s) => s.totalMSE),
                type: "scatter",
                mode: "lines",
                name: "Test MSE",
                line: { color: "hsl(271,91%,65%)", width: 3, dash: "dot" },
              },
              {
                x: sim.map((s) => s.degree),
                y: sim.map(() => SIGMA * SIGMA),
                type: "scatter",
                mode: "lines",
                name: "Bayes (σ²)",
                line: { color: "hsl(215,16%,47%)", width: 1, dash: "dash" },
              },
              {
                x: [degree, degree],
                y: [0, Math.max(...sim.map((s) => s.totalMSE)) * 1.05],
                type: "scatter",
                mode: "lines",
                name: "Current",
                line: { color: "hsl(38,92%,50%)", width: 1.5 },
                showlegend: false,
              },
            ]}
            layout={{
              xaxis: { title: { text: "Polynomial degree" }, dtick: 1 },
              yaxis: { title: { text: "Error" }, range: [0, Math.max(...sim.map((s) => s.totalMSE)) * 1.1] },
            }}
          />
          <div className="grid grid-cols-3 gap-2 mt-3 text-xs">
            <Stat label="Bias²" value={fmt(cur.bias2, 3)} color="text-rose-500" />
            <Stat label="Variance" value={fmt(cur.variance, 3)} color="text-blue-500" />
            <Stat label="Test MSE" value={fmt(cur.totalMSE, 3)} color="text-violet-500" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-5">
          <div className="text-sm font-semibold mb-2">Fit at this flexibility</div>
          <Plot
            height={220}
            data={[
              {
                x: sample.xs,
                y: sample.ys,
                type: "scatter",
                mode: "markers",
                name: "Train",
                marker: { color: "hsl(215,16%,55%)", size: 6, opacity: 0.7 },
              },
              {
                x: X_GRID,
                y: X_GRID.map(trueCurve),
                type: "scatter",
                mode: "lines",
                name: "Truth f(x)",
                line: { color: "hsl(142,71%,45%)", width: 2, dash: "dot" },
              },
              {
                x: X_GRID,
                y: fitGrid,
                type: "scatter",
                mode: "lines",
                name: "Fit",
                line: { color: "hsl(217,91%,60%)", width: 2.5 },
              },
            ]}
            layout={{
              xaxis: { title: { text: "x" } },
              yaxis: { title: { text: "y" } },
            }}
          />
          <div className="mt-4">
            <Slider
              label="Polynomial degree"
              value={degree}
              onChange={(v) => setDegree(Math.round(v))}
              min={1}
              max={14}
              step={1}
              digits={0}
            />
          </div>
          <p className="text-xs text-muted-foreground mt-3">
            Low degree = underfit (high bias). Pushing it past ~6 starts to chase noise (variance shoots up).
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

function Stat({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="rounded-md border border-border bg-card/50 p-2">
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className={`font-mono tabular-nums font-semibold ${color}`}>{value}</div>
    </div>
  );
}
