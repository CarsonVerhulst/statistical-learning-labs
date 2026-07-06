"use client";
import { useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Plot } from "@/components/plot";
import { gaussianClusters } from "@/lib/stats/datasets";
import { fitLinearSVM, epsilonRegime } from "@/lib/stats/svm";
import { fmt } from "@/lib/utils";

const DATASET = gaussianClusters(140, 1.6, 7);

export function SVCLab() {
  const [logC, setLogC] = useState(0); // C = 10^logC
  const C = Math.pow(10, logC);

  const fit = useMemo(() => fitLinearSVM(DATASET.X, DATASET.y, C, 5000, 11), [C]);

  const regimes = useMemo(
    () =>
      DATASET.X.map((x, i) => {
        const r = epsilonRegime(fit, x as [number, number], DATASET.y[i]);
        return r;
      }),
    [fit]
  );

  // Build decision boundary line and margin lines: w·x + b = 0 (boundary), = ±1 (margins)
  const xRange = [-5, 5];
  const lines = useMemo(() => {
    const [w0, w1] = fit.w;
    const b = fit.b;
    if (Math.abs(w1) < 1e-6) return null;
    const yAt = (x: number, level: number) => (level - b - w0 * x) / w1;
    return {
      boundary: { x: xRange, y: xRange.map((x) => yAt(x, 0)) },
      mPos: { x: xRange, y: xRange.map((x) => yAt(x, 1)) },
      mNeg: { x: xRange, y: xRange.map((x) => yAt(x, -1)) },
    };
  }, [fit]);

  const counts = {
    ok: regimes.filter((r) => r.regime === "ok").length,
    margin: regimes.filter((r) => r.regime === "margin").length,
    miss: regimes.filter((r) => r.regime === "miss").length,
  };

  const colorMap = { ok: "hsl(142,71%,50%)", margin: "hsl(38,92%,55%)", miss: "hsl(0,84%,62%)" };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <Card className="lg:col-span-2">
        <CardContent className="pt-5">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm font-semibold">Decision boundary, margin slab, slack regime</div>
            <Badge variant="brand" className="font-mono">C = {fmt(C, C < 0.1 ? 3 : 2)}</Badge>
          </div>
          <Plot
            height={420}
            data={[
              ...(["ok", "margin", "miss"] as const).map((kind) => ({
                x: DATASET.X.filter((_, i) => regimes[i].regime === kind).map((p) => p[0]),
                y: DATASET.X.filter((_, i) => regimes[i].regime === kind).map((p) => p[1]),
                type: "scatter" as const,
                mode: "markers" as const,
                name:
                  kind === "ok" ? "ε = 0 (correct)" :
                  kind === "margin" ? "0 < ε ≤ 1 (violates margin)" :
                  "ε > 1 (misclassified)",
                marker: {
                  color: DATASET.y
                    .map((label, i) => (regimes[i].regime === kind ? label : null))
                    .filter((v) => v !== null)
                    .map((label) => (label === 0 ? colorMap[kind] : colorMap[kind])) as string[],
                  symbol: DATASET.y
                    .map((label, i) => (regimes[i].regime === kind ? label : null))
                    .filter((v) => v !== null)
                    .map((label) => (label === 0 ? "circle" : "diamond")) as string[],
                  size: 9,
                  line: { color: "rgba(0,0,0,0.4)", width: 0.6 },
                },
              })),
              ...(lines
                ? [
                    {
                      x: lines.mPos.x, y: lines.mPos.y,
                      type: "scatter" as const, mode: "lines" as const,
                      name: "Margin",
                      line: { color: "hsl(217,91%,60%)", width: 1, dash: "dot" as const },
                      showlegend: false,
                    },
                    {
                      x: lines.mNeg.x, y: lines.mNeg.y,
                      type: "scatter" as const, mode: "lines" as const,
                      name: "Margin",
                      line: { color: "hsl(217,91%,60%)", width: 1, dash: "dot" as const },
                      showlegend: false,
                    },
                    {
                      x: lines.boundary.x, y: lines.boundary.y,
                      type: "scatter" as const, mode: "lines" as const,
                      name: "Decision boundary",
                      line: { color: "hsl(217,91%,60%)", width: 2.5 },
                    },
                  ]
                : []),
            ]}
            layout={{
              xaxis: { range: [-5, 5], title: { text: "x₁" } },
              yaxis: { range: [-5, 5], title: { text: "x₂" }, scaleanchor: "x", scaleratio: 1 },
            }}
          />
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-5">
          <div className="text-sm font-semibold mb-2">Slack budget (ISLR C)</div>
          <Slider
            label="log₁₀ C"
            value={logC}
            onChange={setLogC}
            min={-2}
            max={2.5}
            step={0.05}
            format={(v) => `${v.toFixed(2)} → C=${fmt(Math.pow(10, v), 2)}`}
          />
          <div className="text-xs text-muted-foreground mt-3 leading-relaxed">
            Drag right for <strong className="text-foreground">more slack</strong>. Margin widens, more
            points become support vectors. Drag left for a hard margin.
          </div>

          <div className="mt-5 space-y-2">
            <Stat label="Margin M" value={fmt(fit.margin, 3)} dot="hsl(217,91%,60%)" />
            <Stat label="ε = 0" value={`${counts.ok} pts`} dot={colorMap.ok} />
            <Stat label="0 < ε ≤ 1" value={`${counts.margin} pts`} dot={colorMap.margin} />
            <Stat label="ε > 1" value={`${counts.miss} pts`} dot={colorMap.miss} />
          </div>

          <div className="mt-5 rounded-md border border-border bg-muted/30 p-3 text-xs leading-relaxed">
            <div className="font-semibold text-foreground mb-1">Why this works</div>
            Larger C relaxes the budget on slack, so the optimizer can afford a wider margin even if more
            points violate it. Fewer points sit on the boundary ⇒ less variance.
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function Stat({ label, value, dot }: { label: string; value: string; dot: string }) {
  return (
    <div className="flex items-center justify-between rounded-md border border-border bg-card/50 px-3 py-2 text-xs">
      <div className="flex items-center gap-2">
        <span className="h-2 w-2 rounded-full" style={{ background: dot }} />
        <span className="text-muted-foreground">{label}</span>
      </div>
      <span className="font-mono tabular-nums font-semibold">{value}</span>
    </div>
  );
}
