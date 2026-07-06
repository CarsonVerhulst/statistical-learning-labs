"use client";
import { InlineMath, BlockMath } from "react-katex";
import { cn } from "@/lib/utils";

export function M({ children, className }: { children: string; className?: string }) {
  return (
    <span className={cn("font-mono", className)}>
      <InlineMath math={children} />
    </span>
  );
}

export function MBlock({ children, className }: { children: string; className?: string }) {
  return (
    <div className={cn("my-2 overflow-x-auto", className)}>
      <BlockMath math={children} />
    </div>
  );
}
