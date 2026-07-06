import Link from "next/link";
import { CATEGORIES, TOPICS, topicsByCategory } from "@/lib/topics";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Sparkles, ListChecks, BookOpen } from "lucide-react";

export default function Home() {
  const grouped = topicsByCategory();
  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <div className="flex items-center gap-2 text-xs">
          <span className="inline-block h-2 w-2 rounded-full bg-brand animate-pulse" />
          <span className="text-muted-foreground uppercase tracking-widest font-semibold text-[10px]">
            Statistical Learning · Study Lab
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
          Build intuition for{" "}
          <span className="bg-gradient-to-r from-brand to-brand-2 bg-clip-text text-transparent">
            every method
          </span>
          .
        </h1>
        <p className="text-muted-foreground max-w-2xl">
          Interactive visuals for the {TOPICS.length} core methods covered in STAT 4052.
          Move sliders, watch tradeoffs, drill the practice exam, and own the formulas.
        </p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <Link href="/practice" className="group">
          <Card className="p-5 transition-all hover:border-brand hover:shadow-md">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-lg bg-brand/10 text-brand flex items-center justify-center">
                <ListChecks className="h-4 w-4" />
              </div>
              <div className="flex-1">
                <div className="font-semibold text-sm">Practice quiz</div>
                <div className="text-xs text-muted-foreground">10 T/F + 4 short answer</div>
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-brand transition-colors" />
            </div>
          </Card>
        </Link>
        <Link href="/topics/bias-variance" className="group">
          <Card className="p-5 transition-all hover:border-brand hover:shadow-md">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-lg bg-brand-2/10 text-brand-2 flex items-center justify-center">
                <Sparkles className="h-4 w-4" />
              </div>
              <div className="flex-1">
                <div className="font-semibold text-sm">Start: Bias–Variance</div>
                <div className="text-xs text-muted-foreground">The master tradeoff</div>
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-brand-2 transition-colors" />
            </div>
          </Card>
        </Link>
        <Link href="/reference" className="group">
          <Card className="p-5 transition-all hover:border-brand hover:shadow-md">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-lg bg-success/10 text-success flex items-center justify-center">
                <BookOpen className="h-4 w-4" />
              </div>
              <div className="flex-1">
                <div className="font-semibold text-sm">Formula reference</div>
                <div className="text-xs text-muted-foreground">Every formula, searchable</div>
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-success transition-colors" />
            </div>
          </Card>
        </Link>
      </div>

      {(Object.entries(grouped) as [keyof typeof CATEGORIES, typeof TOPICS][]).map(([cat, topics]) => {
        if (!topics.length) return null;
        const meta = CATEGORIES[cat];
        return (
          <section key={cat} className="space-y-3">
            <div className="flex items-baseline gap-3">
              <div className={`h-1 w-8 rounded-full bg-gradient-to-r ${meta.color}`} />
              <h2 className="text-sm font-semibold tracking-widest uppercase text-muted-foreground">
                {meta.label}
              </h2>
              <span className="text-xs text-muted-foreground">{topics.length}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
              {topics.map((t) => (
                <Link key={t.slug} href={`/topics/${t.slug}`} className="group">
                  <Card className="p-5 h-full transition-all hover:border-brand hover:shadow-md hover:-translate-y-0.5">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-semibold tracking-tight">{t.title}</h3>
                      <Badge variant="outline" className="text-[10px] font-mono">
                        {t.lever}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{t.blurb}</p>
                    <div className="mt-3 text-xs text-muted-foreground/80 font-mono">{t.short}</div>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
