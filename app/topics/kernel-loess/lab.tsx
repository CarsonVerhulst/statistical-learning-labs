"use client";
import { useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Plot } from "@/components/plot";
import { fmt } from "@/lib/utils";
import { kernelSmoother } from "@/lib/stats/models";
import { regressionSample, trueCurve } from "@/lib/stats/datasets";
import { linspace } from "@/lib/stats/rng";

const SAMPLE = regressionSample(80, 0.4, 7);
const X_GRID = linspace(-3, 3, 200);

export function KernelLab() {
  const [h, setH] = useState(0.4);
  const fit = useMemo(() => {
    const f = kernelSmoother(SAMPLE.x, SAMPLE.y, h);
    return X_GRID.map(f);
  }, [h]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <Card className="lg:col-span-2">
        <CardContent className="pt-5">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm font-semibold">Gaussian kernel smoother</div>
            <Badge variant="brand" className="font-mono">h = {fmt(h, 2)}</Badge>
          </div>
          <Plot
            height={360}
            data={[
              {
                x: SAMPLE.x, y: SAMPLE.y,
                type: "scatter", mode: "markers",
                name: "Data",
                marker: { color: "hsl(215,16%,55%)", size: 6, opacity: 0.6 },
              },
              {
                x: X_GRID, y: X_GRID.map(trueCurve),
                type: "scatter", mode: "lines",
                name: "Truth",
                line: { color: "hsl(142,71%,45%)", width: 2, dash: "dot" },
              },
              {
                x: X_GRID, y: fit,
                type: "scatter", mode: "lines",
                name: "Smoothed",
                line: { color: "hsl(217,91%,60%)", width: 2.5 },
              },
            ]}
            layout={{
              xaxis: { title: { text: "x" } },
              yaxis: { title: { text: "y" }, range: [-2.5, 2.5] },
            }}
          />
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-5 space-y-4">
          <Slider
            label="Bandwidth h"
            value={h}
            onChange={setH}
            min={0.05}
            max={2.5}
            step={0.05}
            digits={2}
          />
          <div className="rounded-md border border-border bg-muted/30 p-3 text-xs leading-relaxed">
            Push h down: every wiggle is chased. Push h up: the curve flattens to the global mean. The CV-optimal h is somewhere around 0.3–0.5 for this generator.
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
