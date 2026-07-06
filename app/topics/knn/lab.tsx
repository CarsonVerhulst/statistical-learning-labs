"use client";
import { useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Plot } from "@/components/plot";
import { knnPredict } from "@/lib/stats/models";
import { circles, gaussianClusters, moons, type Dataset2D } from "@/lib/stats/datasets";
import { Button } from "@/components/ui/button";
import { linspace } from "@/lib/stats/rng";

const DATASETS: Dataset2D[] = [
  gaussianClusters(160, 1.7, 4),
  moons(160, 0.22, 9),
  circles(160, 1.2, 5),
];

const GRID_RES = 36;

export function KNNLab() {
  const [K, setK] = useState(5);
  const [datasetIdx, setDatasetIdx] = useState(0);
  const dataset = DATASETS[datasetIdx];

  const { gridX, gridY, gridZ, range } = useMemo(() => {
    const xs = dataset.X.map((p) => p[0]);
    const ys = dataset.X.map((p) => p[1]);
    const xMin = Math.min(...xs) - 0.5;
    const xMax = Math.max(...xs) + 0.5;
    const yMin = Math.min(...ys) - 0.5;
    const yMax = Math.max(...ys) + 0.5;
    const gx = linspace(xMin, xMax, GRID_RES);
    const gy = linspace(yMin, yMax, GRID_RES);
    const Z: number[][] = [];
    for (let j = 0; j < GRID_RES; j++) {
      const row: number[] = [];
      for (let i = 0; i < GRID_RES; i++) {
        row.push(knnPredict(dataset.X, dataset.y, [gx[i], gy[j]], K));
      }
      Z.push(row);
    }
    return { gridX: gx, gridY: gy, gridZ: Z, range: [xMin, xMax, yMin, yMax] };
  }, [K, dataset]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <Card className="lg:col-span-2">
        <CardContent className="pt-5">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm font-semibold">Decision regions · {dataset.name}</div>
            <Badge variant="brand" className="font-mono">K = {K}</Badge>
          </div>
          <Plot
            height={420}
            data={[
              {
                x: gridX,
                y: gridY,
                z: gridZ,
                type: "contour",
                colorscale: [
                  [0, "rgba(217,91%,60%, 0.18)"],
                  [0.5, "rgba(255,255,255,0)"],
                  [1, "rgba(0, 84%, 60%, 0.18)"],
                ] as never,
                showscale: false,
                contours: { start: 0, end: 1, size: 0.05 },
                line: { width: 0 },
                opacity: 0.85,
              },
              {
                x: gridX, y: gridY, z: gridZ,
                type: "contour",
                contours: { start: 0.5, end: 0.5, size: 1, coloring: "lines" },
                line: { color: "hsl(217,91%,60%)", width: 2.5 },
                showscale: false,
                showlegend: false,
              },
              {
                x: dataset.X.filter((_, i) => dataset.y[i] === 0).map((p) => p[0]),
                y: dataset.X.filter((_, i) => dataset.y[i] === 0).map((p) => p[1]),
                type: "scatter",
                mode: "markers",
                name: "Class 0",
                marker: { color: "hsl(217,91%,55%)", size: 8, line: { color: "white", width: 1 } },
              },
              {
                x: dataset.X.filter((_, i) => dataset.y[i] === 1).map((p) => p[0]),
                y: dataset.X.filter((_, i) => dataset.y[i] === 1).map((p) => p[1]),
                type: "scatter",
                mode: "markers",
                name: "Class 1",
                marker: { color: "hsl(0,84%,60%)", size: 8, symbol: "diamond", line: { color: "white", width: 1 } },
              },
            ]}
            layout={{
              xaxis: { range: [range[0], range[1]], title: { text: "x₁" } },
              yaxis: { range: [range[2], range[3]], title: { text: "x₂" }, scaleanchor: "x", scaleratio: 1 },
            }}
          />
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-5 space-y-4">
          <div>
            <div className="text-sm font-semibold mb-2">Dataset</div>
            <div className="flex flex-col gap-1">
              {DATASETS.map((d, i) => (
                <Button
                  key={d.name}
                  variant={i === datasetIdx ? "brand" : "outline"}
                  size="sm"
                  onClick={() => setDatasetIdx(i)}
                  className="justify-start"
                >
                  {d.name}
                </Button>
              ))}
            </div>
          </div>
          <Slider
            label="K (neighbors)"
            value={K}
            onChange={(v) => setK(Math.round(v))}
            min={1}
            max={51}
            step={1}
            digits={0}
          />
          <div className="rounded-md border border-border bg-muted/30 p-3 text-xs leading-relaxed">
            <div className="font-semibold text-foreground mb-1">What to look for</div>
            K=1: jagged boundary that perfectly separates training. As K grows the boundary smooths and may misclassify some training points — that&apos;s bias appearing.
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
