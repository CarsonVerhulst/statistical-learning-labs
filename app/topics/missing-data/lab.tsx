"use client";
import { useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Plot } from "@/components/plot";
import { Button } from "@/components/ui/button";
import { fmt } from "@/lib/utils";
import { makeNormal, makeRng } from "@/lib/stats/rng";
import { mean, sd } from "@/lib/stats/matrix";

function generate(n = 200, rho = 0.7, seed = 42) {
  const norm = makeNormal(seed);
  const xs: number[] = [];
  const ys: number[] = [];
  for (let i = 0; i < n; i++) {
    const a = norm();
    const b = rho * a + Math.sqrt(1 - rho * rho) * norm();
    xs.push(a);
    ys.push(b);
  }
  return { xs, ys };
}

const DATA = generate(200, 0.75, 42);

function applyMissing(
  xs: number[], ys: number[], pct: number, mode: "mcar" | "mar" | "mnar", seed = 1
) {
  const rand = makeRng(seed);
  const norm = makeNormal(seed + 1);
  void norm;
  const isMissing: boolean[] = [];
  for (let i = 0; i < ys.length; i++) {
    let p = pct;
    if (mode === "mar") p = pct * (xs[i] > 0 ? 1.6 : 0.4);
    if (mode === "mnar") p = pct * (ys[i] > 0 ? 1.7 : 0.3);
    isMissing.push(rand() < p);
  }
  return isMissing;
}

export function ImputationLab() {
  const [pct, setPct] = useState(0.3);
  const [mode, setMode] = useState<"mcar" | "mar" | "mnar">("mar");

  const { xs, ys } = DATA;
  const missing = useMemo(() => applyMissing(xs, ys, pct, mode, 7), [pct, mode]);
  const observedY = ys.filter((_, i) => !missing[i]);
  const yMean = mean(observedY);

  const ysImputed = useMemo(() => ys.map((y, i) => (missing[i] ? yMean : y)), [missing, yMean, ys]);

  const corrTrue = useMemo(() => corr(xs, ys), [xs, ys]);
  const corrCC = useMemo(() => {
    const x = xs.filter((_, i) => !missing[i]);
    const y = ys.filter((_, i) => !missing[i]);
    return corr(x, y);
  }, [xs, ys, missing]);
  const corrImputed = useMemo(() => corr(xs, ysImputed), [xs, ysImputed]);
  const sdTrue = useMemo(() => sd(ys), [ys]);
  const sdImputed = useMemo(() => sd(ysImputed), [ysImputed]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <Card className="lg:col-span-2">
        <CardContent className="pt-5">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm font-semibold">Mean imputation on Y · scatter</div>
            <Badge variant="brand" className="font-mono">missing = {fmt(missing.filter(Boolean).length / xs.length * 100, 0)}%</Badge>
          </div>
          <Plot
            height={360}
            data={[
              {
                x: xs.filter((_, i) => !missing[i]),
                y: ys.filter((_, i) => !missing[i]),
                type: "scatter", mode: "markers",
                name: "Observed",
                marker: { color: "hsl(217,91%,60%)", size: 6, opacity: 0.7 },
              },
              {
                x: xs.filter((_, i) => missing[i]),
                y: ys.filter((_, i) => missing[i]).map(() => yMean),
                type: "scatter", mode: "markers",
                name: "Imputed (= ȳ)",
                marker: { color: "hsl(0,84%,60%)", size: 8, symbol: "x" },
              },
              {
                x: xs.filter((_, i) => missing[i]),
                y: ys.filter((_, i) => missing[i]),
                type: "scatter", mode: "markers",
                name: "Truth (hidden)",
                marker: { color: "hsl(215,16%,55%)", size: 6, opacity: 0.4 },
              },
            ]}
            layout={{
              xaxis: { title: { text: "X" } },
              yaxis: { title: { text: "Y" } },
            }}
          />
          <div className="grid grid-cols-3 gap-2 mt-3 text-xs">
            <Stat label="True corr(X,Y)" value={fmt(corrTrue, 3)} />
            <Stat label="Complete-case" value={fmt(corrCC, 3)} />
            <Stat label="Mean-imputed" value={fmt(corrImputed, 3)} bad={Math.abs(corrImputed - corrTrue) > 0.1} />
          </div>
          <div className="text-xs text-muted-foreground mt-2">
            SD(Y): truth = <span className="font-mono">{fmt(sdTrue, 3)}</span>, imputed ={" "}
            <span className="font-mono">{fmt(sdImputed, 3)}</span> — mean imputation collapses variability.
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-5 space-y-4">
          <div>
            <div className="text-sm font-semibold mb-2">Missingness mechanism</div>
            <div className="grid grid-cols-3 gap-2">
              <Button variant={mode === "mcar" ? "brand" : "outline"} size="sm" onClick={() => setMode("mcar")}>MCAR</Button>
              <Button variant={mode === "mar" ? "brand" : "outline"} size="sm" onClick={() => setMode("mar")}>MAR</Button>
              <Button variant={mode === "mnar" ? "brand" : "outline"} size="sm" onClick={() => setMode("mnar")}>MNAR</Button>
            </div>
          </div>
          <Slider
            label="Fraction missing"
            value={pct}
            onChange={setPct}
            min={0.05}
            max={0.7}
            step={0.05}
            digits={2}
          />
          <div className="rounded-md border border-border bg-muted/30 p-3 text-xs leading-relaxed">
            Try MCAR vs MAR vs MNAR at the same %. Under MCAR, complete-case correlation stays close to truth. Under MAR/MNAR it drifts. Mean imputation always under-estimates the spread.
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function corr(x: number[], y: number[]) {
  const n = x.length;
  const mx = x.reduce((a, b) => a + b, 0) / n;
  const my = y.reduce((a, b) => a + b, 0) / n;
  let num = 0, dx = 0, dy = 0;
  for (let i = 0; i < n; i++) {
    num += (x[i] - mx) * (y[i] - my);
    dx += (x[i] - mx) ** 2;
    dy += (y[i] - my) ** 2;
  }
  return num / Math.sqrt(dx * dy);
}

function Stat({ label, value, bad }: { label: string; value: string; bad?: boolean }) {
  return (
    <div className={`rounded-md border p-2 ${bad ? "border-danger/40" : "border-border"}`}>
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className={`font-mono tabular-nums font-semibold ${bad ? "text-danger" : ""}`}>{value}</div>
    </div>
  );
}
