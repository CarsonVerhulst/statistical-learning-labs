"use client";
import { useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Plot } from "@/components/plot";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { fmt } from "@/lib/utils";
import { pcaFull, project } from "@/lib/stats/pca";
import { makeNormal, makeRng } from "@/lib/stats/rng";

function generateData(n = 200, p = 6, seed = 17) {
  const norm = makeNormal(seed);
  const rand = makeRng(seed + 1);
  // 2 latent factors driving the data
  const data: number[][] = [];
  for (let i = 0; i < n; i++) {
    const f1 = norm(0, 2);
    const f2 = norm(0, 1);
    const row = [
      f1 + 0.3 * norm(),
      0.8 * f1 + 0.4 * norm(),
      -0.5 * f1 + f2 + 0.4 * norm(),
      f2 + 0.5 * norm(),
      0.3 * f2 + 0.6 * norm(),
      0.6 * norm(),
    ];
    void rand;
    data.push(row);
  }
  return data.slice(0, n).map((r) => r.slice(0, p));
}

const DATA = generateData(180, 6, 17);
const PCA_RESULT = pcaFull(DATA);
const PROJ = project(DATA, PCA_RESULT.eigvecs, PCA_RESULT.mean, 2);

export function PCALab() {
  const [M, setM] = useState(2);

  const cumPVE = useMemo(() => {
    let s = 0;
    return PCA_RESULT.pve.map((v) => (s += v));
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <Card>
        <CardContent className="pt-5">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm font-semibold">Scree plot · variance per PC</div>
            <Badge variant="brand">M = {M} · PVE = {fmt(cumPVE[M - 1] ?? 0, 3)}</Badge>
          </div>
          <Plot
            height={300}
            data={[
              {
                x: PCA_RESULT.pve.map((_, i) => `PC${i + 1}`),
                y: PCA_RESULT.pve,
                type: "bar",
                marker: {
                  color: PCA_RESULT.pve.map((_, i) => i < M ? "hsl(217,91%,60%)" : "hsl(215,16%,55%)"),
                },
                name: "PVE",
              },
              {
                x: PCA_RESULT.pve.map((_, i) => `PC${i + 1}`),
                y: cumPVE,
                type: "scatter",
                mode: "lines+markers",
                name: "Cumulative PVE",
                yaxis: "y2",
                line: { color: "hsl(271,91%,65%)" },
              },
            ]}
            layout={{
              yaxis: { title: { text: "PVE" }, range: [0, Math.max(...PCA_RESULT.pve) * 1.1] },
              yaxis2: { title: { text: "Cumulative" }, overlaying: "y", side: "right", range: [0, 1.05] },
            }}
          />
          <div className="mt-3">
            <Slider
              label="# components M"
              value={M}
              onChange={(v) => setM(Math.round(v))}
              min={1}
              max={PCA_RESULT.pve.length}
              step={1}
              digits={0}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-5">
          <div className="text-sm font-semibold mb-2">First two PCs · projection</div>
          <Plot
            height={300}
            data={[
              {
                x: PROJ.map((p) => p[0]),
                y: PROJ.map((p) => p[1]),
                type: "scatter",
                mode: "markers",
                marker: { color: "hsl(217,91%,60%)", size: 7, opacity: 0.7 },
              },
            ]}
            layout={{
              xaxis: { title: { text: `PC1 · ${fmt(PCA_RESULT.pve[0] * 100, 1)}%` } },
              yaxis: { title: { text: `PC2 · ${fmt(PCA_RESULT.pve[1] * 100, 1)}%` }, scaleanchor: "x", scaleratio: 1 },
              showlegend: false,
            }}
          />
          <p className="text-xs text-muted-foreground mt-3">
            Move the M slider — the bars shift. <code className="font-mono">M = p</code> recovers OLS exactly. Smaller M = more bias, less variance.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
