import { cn } from "@/lib/utils";
import { HTMLAttributes } from "react";

type Variant = "default" | "secondary" | "outline" | "success" | "warn" | "danger" | "brand";
const variants: Record<Variant, string> = {
  default: "bg-primary text-primary-foreground",
  secondary: "bg-muted text-foreground",
  outline: "border border-border text-foreground",
  success: "bg-success/15 text-success ring-1 ring-success/30",
  warn: "bg-warn/15 text-warn ring-1 ring-warn/30",
  danger: "bg-danger/15 text-danger ring-1 ring-danger/30",
  brand: "bg-brand/15 text-brand ring-1 ring-brand/30",
};

export function Badge({
  className,
  variant = "default",
  ...props
}: HTMLAttributes<HTMLDivElement> & { variant?: Variant }) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}
