"use client";
import { useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Plot } from "@/components/plot";
import { Button } from "@/components/ui/button";
import { polyFit, polyPredict, ols } from "@/lib/stats/models";
import { regressionSample, trueCurve } from "@/lib/stats/datasets";
import { linspace } from "@/lib/stats/rng";

const SAMPLE = regressionSample(80, 0.4, 7);
const X_GRID = linspace(-3, 3, 200);

function naturalBasis(x: number, knots: number[]): number[] {
  // simple cubic spline basis: 1, x, x^2, x^3, (x-k_i)_+^3
  const row = [1, x, x * x, x * x * x];
  for (const k of knots) {
    const t = Math.max(0, x - k);
    row.push(t * t * t);
  }
  return row;
}

function fitSpline(xs: number[], ys: number[], knots: number[]) {
  const X = xs.map((x) => naturalBasis(x, knots));
  return ols(X, ys);
}

function predSpline(beta: number[], x: number, knots: number[]) {
  const row = naturalBasis(x, knots);
  return row.reduce((s, v, i) => s + v * beta[i], 0);
}

export function SplinesLab() {
  const [mode, setMode] = useState<"poly" | "spline">("spline");
  const [param, setParam] = useState(4);

  const fit = useMemo(() => {
    if (mode === "poly") {
      const beta = polyFit(SAMPLE.x, SAMPLE.y, param);
      return X_GRID.map((x) => polyPredict(beta, x));
    } else {
      const k = Math.max(1, Math.round(param));
      const knots = linspace(-2.5, 2.5, k);
      try {
        const beta = fitSpline(SAMPLE.x, SAMPLE.y, knots);
        return X_GRID.map((x) => predSpline(beta, x, knots));
      } catch {
        return X_GRID.map(() => 0);
      }
    }
  }, [mode, param]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <Card className="lg:col-span-2">
        <CardContent className="pt-5">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm font-semibold">Fit on noisy sin(2x) + 0.4·cos(4x)</div>
            <Badge variant="brand" className="font-mono">
              {mode === "poly" ? `degree = ${Math.round(param)}` : `${Math.round(param)} knot${param === 1 ? "" : "s"}`}
            </Badge>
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
                name: "Fit",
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
          <div>
            <div className="text-sm font-semibold mb-2">Method</div>
            <div className="grid grid-cols-2 gap-2">
              <Button variant={mode === "poly" ? "brand" : "outline"} size="sm" onClick={() => { setMode("poly"); setParam(4); }}>Polynomial</Button>
              <Button variant={mode === "spline" ? "brand" : "outline"} size="sm" onClick={() => { setMode("spline"); setParam(4); }}>Cubic spline</Button>
            </div>
          </div>
          <Slider
            label={mode === "poly" ? "Degree D" : "# Knots K"}
            value={param}
            onChange={(v) => setParam(Math.round(v))}
            min={1}
            max={mode === "poly" ? 16 : 12}
            step={1}
            digits={0}
          />
          <div className="rounded-md border border-border bg-muted/30 p-3 text-xs leading-relaxed">
            High polynomial degrees explode at the edges. Splines keep boundary behavior tame because each piece is local — that&apos;s why splines are usually preferred over global polynomials.
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
