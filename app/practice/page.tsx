import { Quiz } from "./quiz";
import { Card } from "@/components/ui/card";
import { ListChecks } from "lucide-react";

export default function Page() {
  return (
    <div className="space-y-8">
      <header className="space-y-3 pb-4 border-b border-border">
        <div className="flex items-center gap-2 text-xs">
          <span className="inline-block h-2 w-2 rounded-full bg-rose-500" />
          <span className="text-muted-foreground uppercase tracking-widest font-semibold text-[10px]">
            Practice mode
          </span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight">Practice quiz</h1>
        <p className="text-sm text-muted-foreground max-w-2xl">
          The 10 T/F questions from the practice exam. Click your answer for instant feedback,
          a one-line explanation, and a pointer to where the concept lives in the dashboard.
        </p>
      </header>

      <Card className="p-3 flex items-center gap-3 bg-brand/5 border-brand/30">
        <ListChecks className="h-4 w-4 text-brand" />
        <div className="text-xs text-muted-foreground">
          Your progress is saved in this browser. Refresh anytime to reset (clear localStorage key{" "}
          <code className="font-mono">stat4052-quiz</code>).
        </div>
      </Card>

      <Quiz />
    </div>
  );
}
