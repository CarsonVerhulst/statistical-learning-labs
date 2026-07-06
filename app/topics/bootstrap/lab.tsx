"use client";
import { useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Plot } from "@/components/plot";
import { fmt } from "@/lib/utils";
import { makeRng, makeNormal } from "@/lib/stats/rng";
import { mean, sd } from "@/lib/stats/matrix";

function generateSample(n = 60, seed = 8) {
  const norm = makeNormal(seed);
  return Array.from({ length: n }, () => 5 + 2 * norm() + 0.4 * Math.pow(norm(), 3));
}

const SAMPLE = generateSample(60, 8);

function bootstrapMeans(sample: number[], B: number, seed = 1) {
  const rand = makeRng(seed);
  const n = sample.length;
  const out: number[] = [];
  for (let b = 0; b < B; b++) {
    let s = 0;
    for (let i = 0; i < n; i++) s += sample[Math.floor(rand() * n)];
    out.push(s / n);
  }
  return out;
}

export function BootstrapLab() {
  const [B, setB] = useState(500);
  const replicates = useMemo(() => bootstrapMeans(SAMPLE, B, 13), [B]);

  const sampleMean = mean(SAMPLE);
  const sampleSE = sd(SAMPLE) / Math.sqrt(SAMPLE.length);
  const bootSE = sd(replicates);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <Card className="lg:col-span-2">
        <CardContent className="pt-5">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm font-semibold">Bootstrap distribution of x̄</div>
            <Badge variant="brand" className="font-mono">B = {B}</Badge>
          </div>
          <Plot
            height={320}
            data={[
              {
                x: replicates,
                type: "histogram",
                marker: { color: "hsl(217,91%,60%)", line: { color: "hsl(217,91%,40%)", width: 0.5 } },
                opacity: 0.85,
                xbins: { start: Math.min(...replicates), end: Math.max(...replicates), size: (Math.max(...replicates) - Math.min(...replicates)) / 30 },
                name: "Bootstrap means",
              },
            ]}
            layout={{
              xaxis: { title: { text: "x̄*" } },
              yaxis: { title: { text: "Frequency" } },
              shapes: [
                {
                  type: "line",
                  x0: sampleMean, x1: sampleMean,
                  y0: 0, y1: 1, yref: "paper",
                  line: { color: "hsl(38,92%,50%)", width: 2, dash: "dot" },
                },
              ],
              annotations: [
                {
                  x: sampleMean, y: 1.02, yref: "paper",
                  text: `original x̄ = ${fmt(sampleMean, 2)}`,
                  showarrow: false, font: { size: 11 },
                },
              ],
            }}
          />
          <div className="grid grid-cols-3 gap-2 mt-3 text-xs">
            <Stat label="x̄ (sample)" value={fmt(sampleMean, 3)} />
            <Stat label="SE — formula s/√n" value={fmt(sampleSE, 3)} />
            <Stat label="SE — bootstrap" value={fmt(bootSE, 3)} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-5 space-y-4">
          <Slider
            label="# bootstrap replicates B"
            value={B}
            onChange={(v) => setB(Math.round(v))}
            min={50}
            max={3000}
            step={50}
            digits={0}
          />
          <div className="rounded-md border border-border bg-muted/30 p-3 text-xs leading-relaxed">
            The bootstrap SE converges to the analytic SE as B grows. The strength of bootstrap is when no clean formula exists (e.g. SE of correlation or regression coefficient with messy predictors).
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-border bg-card/50 p-2">
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="font-mono tabular-nums font-semibold">{value}</div>
    </div>
  );
}
