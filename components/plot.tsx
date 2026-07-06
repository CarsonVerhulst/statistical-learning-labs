"use client";
import { useEffect, useRef } from "react";
import type { Data, Layout, Config } from "plotly.js-dist-min";

type PlotlyType = typeof import("plotly.js-dist-min");

let plotlyPromise: Promise<PlotlyType> | null = null;
function getPlotly(): Promise<PlotlyType> {
  if (!plotlyPromise) {
    plotlyPromise = import("plotly.js-dist-min").then((m) => (m.default ?? m) as unknown as PlotlyType);
  }
  return plotlyPromise;
}

interface PlotProps {
  data: Data[];
  layout?: Partial<Layout>;
  config?: Partial<Config>;
  className?: string;
  height?: number;
  isDark?: boolean;
}

export function Plot({ data, layout, config, className, height = 320, isDark }: PlotProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    getPlotly().then((Plotly) => {
      if (cancelled || !ref.current) return;
      const dark = isDark ?? document.documentElement.classList.contains("dark");
      const baseLayout: Partial<Layout> = {
        autosize: true,
        margin: { l: 48, r: 16, t: 24, b: 40 },
        font: {
          family: "var(--font-geist-sans), ui-sans-serif, system-ui",
          size: 12,
          color: dark ? "#e5e7eb" : "#1f2937",
        },
        paper_bgcolor: "rgba(0,0,0,0)",
        plot_bgcolor: "rgba(0,0,0,0)",
        xaxis: {
          gridcolor: dark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)",
          zerolinecolor: dark ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.15)",
          linecolor: dark ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.2)",
          tickfont: { size: 11 },
        },
        yaxis: {
          gridcolor: dark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)",
          zerolinecolor: dark ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.15)",
          linecolor: dark ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.2)",
          tickfont: { size: 11 },
        },
        legend: {
          bgcolor: "rgba(0,0,0,0)",
          font: { size: 11 },
          orientation: "h",
          y: -0.18,
          x: 0,
        },
        hoverlabel: {
          bgcolor: dark ? "#0a0a0a" : "#ffffff",
          bordercolor: dark ? "#27272a" : "#e5e7eb",
          font: { color: dark ? "#fafafa" : "#1f2937" },
        },
        ...layout,
      };
      const baseConfig: Partial<Config> = {
        displayModeBar: false,
        responsive: true,
        ...config,
      };
      Plotly.react(ref.current, data, baseLayout, baseConfig);
    });
    return () => {
      cancelled = true;
    };
  }, [data, layout, config, isDark]);

  useEffect(() => {
    return () => {
      if (ref.current) {
        getPlotly().then((Plotly) => {
          try {
            Plotly.purge(ref.current!);
          } catch {}
        });
      }
    };
  }, []);

  return <div ref={ref} className={className} style={{ width: "100%", height }} />;
}
