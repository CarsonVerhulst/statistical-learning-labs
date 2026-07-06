"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CATEGORIES, TOPICS, topicsByCategory } from "@/lib/topics";
import { cn } from "@/lib/utils";
import {
  Activity, BarChart3, Brain, GitBranch, Home, LineChart, Network, Sparkles,
  TreePine, Layers, BookOpen, ListChecks, Boxes, Zap, Sigma, Filter,
} from "lucide-react";
import { useEffect, useState } from "react";
import { ThemeToggle } from "./theme-toggle";

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "bias-variance": Activity,
  "linear-regression": LineChart,
  "model-selection": Filter,
  "ridge-lasso": GitBranch,
  "pca-pcr": Layers,
  "glm": Sigma,
  "glm-gof": ListChecks,
  "splines": Sparkles,
  "kernel-loess": Network,
  "knn": Boxes,
  "lda-qda": BarChart3,
  "trees": TreePine,
  "ensembles": Brain,
  "svc": Zap,
  "missing-data": BookOpen,
  "bootstrap": Activity,
  "box-cox": LineChart,
};

export function Sidebar() {
  const pathname = usePathname();
  const grouped = topicsByCategory();
  const [open, setOpen] = useState(false);

  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <>
      <button
        onClick={() => setOpen((s) => !s)}
        className="fixed top-3 left-3 z-50 lg:hidden h-9 w-9 inline-flex items-center justify-center rounded-md border border-border bg-card shadow-sm"
        aria-label="Toggle nav"
      >
        <Layers className="h-4 w-4" />
      </button>
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 w-72 border-r border-border bg-card/60 backdrop-blur-md flex flex-col transition-transform lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="px-5 pt-5 pb-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-brand to-brand-2 flex items-center justify-center shadow-sm">
              <Sigma className="h-4 w-4 text-white" />
            </div>
            <div>
              <div className="text-sm font-semibold tracking-tight">STAT 4052</div>
              <div className="text-[10px] text-muted-foreground tracking-wide uppercase">Study Lab</div>
            </div>
          </Link>
          <ThemeToggle />
        </div>

        <nav className="flex-1 overflow-y-auto px-3 pb-4 space-y-4">
          <div>
            <Link
              href="/"
              className={cn(
                "flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                pathname === "/"
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
              )}
            >
              <Home className="h-4 w-4" /> Dashboard
            </Link>
            <Link
              href="/practice"
              className={cn(
                "flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                pathname === "/practice"
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
              )}
            >
              <ListChecks className="h-4 w-4" /> Practice quiz
            </Link>
            <Link
              href="/reference"
              className={cn(
                "flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                pathname === "/reference"
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
              )}
            >
              <BookOpen className="h-4 w-4" /> Formula reference
            </Link>
          </div>
          {(Object.entries(grouped) as [keyof typeof CATEGORIES, typeof TOPICS][]).map(([cat, topics]) => {
            if (!topics.length) return null;
            return (
              <div key={cat}>
                <div className="px-3 mb-1 text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">
                  {CATEGORIES[cat].label}
                </div>
                <div className="space-y-0.5">
                  {topics.map((t) => {
                    const Icon = ICONS[t.slug] ?? Activity;
                    const href = `/topics/${t.slug}`;
                    const active = pathname === href;
                    return (
                      <Link
                        key={t.slug}
                        href={href}
                        className={cn(
                          "flex items-center gap-2 px-3 py-1.5 rounded-md text-sm transition-colors",
                          active
                            ? "bg-accent text-accent-foreground font-medium"
                            : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
                        )}
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0" />
                        <span className="truncate">{t.title}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </nav>

        <div className="border-t border-border px-5 py-3 text-[10px] text-muted-foreground">
          Final exam · May 4, 2026
        </div>
      </aside>

      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/30 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}
    </>
  );
}
