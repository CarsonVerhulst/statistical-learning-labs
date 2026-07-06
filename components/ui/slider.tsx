"use client";
import { cn, fmt } from "@/lib/utils";

interface SliderProps {
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step?: number;
  label?: string;
  unit?: string;
  digits?: number;
  className?: string;
  format?: (v: number) => string;
}

export function Slider({
  value, onChange, min, max, step = 0.01, label, unit, digits = 2, className, format,
}: SliderProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      {label && (
        <div className="flex items-baseline justify-between">
          <label className="text-xs font-medium text-muted-foreground tracking-wide uppercase">
            {label}
          </label>
          <span className="font-mono text-sm tabular-nums text-foreground">
            {format ? format(value) : fmt(value, digits)}
            {unit && <span className="ml-0.5 text-muted-foreground">{unit}</span>}
          </span>
        </div>
      )}
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
      />
    </div>
  );
}
