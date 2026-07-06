"use client";
import { useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Plot } from "@/components/plot";
import { sigmoid } from "@/lib/stats/models";
import { fmt } from "@/lib/utils";
import { linspace } from "@/lib/stats/rng";

const X_GRID = linspace(-6, 6, 120);

export function LogisticLab() {
  const [beta0, setBeta0] = useState(0);
  const [beta1, setBeta1] = useState(1);

  const probs = useMemo(() => X_GRID.map((x) => sigmoid(beta0 + beta1 * x)), [beta0, beta1]);
  const odds1 = Math.exp(beta1);
  const pctChange = (Math.exp(beta1) - 1) * 100;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <Card className="lg:col-span-2">
        <CardContent className="pt-5">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm font-semibold">π(x) = e^(β₀+β₁x) / (1 + e^(β₀+β₁x))</div>
            <Badge variant="brand" className="font-mono">β₀ = {fmt(beta0, 2)} · β₁ = {fmt(beta1, 2)}</Badge>
          </div>
          <Plot
            height={320}
            data={[
              {
                x: X_GRID, y: probs,
                type: "scatter", mode: "lines",
                name: "π(x)",
                line: { color: "hsl(217,91%,60%)", width: 3 },
              },
              {
                x: X_GRID, y: X_GRID.map(() => 0.5),
                type: "scatter", mode: "lines",
                line: { color: "hsl(215,16%,55%)", width: 1, dash: "dash" },
                showlegend: false,
              },
              {
                x: [-beta0 / (beta1 || 1e-9), -beta0 / (beta1 || 1e-9)],
                y: [0, 1],
                type: "scatter", mode: "lines",
                line: { color: "hsl(38,92%,50%)", width: 1.5, dash: "dot" },
                name: "decision boundary (π=0.5)",
              },
            ]}
            layout={{
              xaxis: { title: { text: "x" }, range: [-6, 6] },
              yaxis: { title: { text: "P(Y=1 | x)" }, range: [-0.05, 1.05] },
            }}
          />
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-5 space-y-4">
          <Slider label="β₀ (intercept)" value={beta0} onChange={setBeta0} min={-4} max={4} step={0.05} />
          <Slider label="β₁ (slope)" value={beta1} onChange={setBeta1} min={-3} max={3} step={0.05} />

          <div className="grid grid-cols-2 gap-2">
            <Stat label="Odds ratio e^β₁" value={fmt(odds1, 3)} />
            <Stat label="% change in odds" value={`${pctChange >= 0 ? "+" : ""}${fmt(pctChange, 1)}%`} />
          </div>

          <div className="rounded-md border border-border bg-muted/30 p-3 text-xs leading-relaxed">
            <div className="font-semibold text-foreground mb-1">Reading template</div>
            Holding others fixed, a 1-unit increase in <em>x</em> multiplies the odds of <em>Y=1</em> by{" "}
            <span className="font-mono">{fmt(odds1, 3)}</span> — i.e.{" "}
            <span className="font-mono">{pctChange >= 0 ? "+" : ""}{fmt(pctChange, 1)}%</span> change in odds.
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-border bg-card/50 p-2.5">
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="font-mono tabular-nums font-semibold text-sm">{value}</div>
    </div>
  );
}
