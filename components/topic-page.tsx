import { CATEGORIES, type Topic } from "@/lib/topics";
import { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export function TopicHeader({ topic }: { topic: Topic }) {
  const cat = CATEGORIES[topic.category];
  return (
    <header className="space-y-3 pb-4 border-b border-border mb-6">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="h-3 w-3" /> Dashboard
      </Link>
      <div className="flex items-center gap-2 text-xs">
        <span className={`inline-block h-2 w-2 rounded-full bg-gradient-to-br ${cat.color}`} />
        <span className="text-muted-foreground uppercase tracking-widest font-semibold text-[10px]">
          {cat.label}
        </span>
      </div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">{topic.title}</h1>
          <p className="text-sm text-muted-foreground mt-1">{topic.blurb}</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="font-medium text-foreground">Lever:</span> {topic.lever}
        </div>
      </div>
    </header>
  );
}

export function Section({ title, kicker, children }: { title: string; kicker?: string; children: ReactNode }) {
  return (
    <section className="space-y-3">
      <div>
        {kicker && (
          <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold mb-0.5">
            {kicker}
          </div>
        )}
        <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
      </div>
      {children}
    </section>
  );
}
