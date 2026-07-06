import { Reference } from "./reference";
import { Card } from "@/components/ui/card";
import { BookOpen } from "lucide-react";

export default function Page() {
  return (
    <div className="space-y-8">
      <header className="space-y-3 pb-4 border-b border-border">
        <div className="flex items-center gap-2 text-xs">
          <span className="inline-block h-2 w-2 rounded-full bg-success" />
          <span className="text-muted-foreground uppercase tracking-widest font-semibold text-[10px]">
            Quick reference
          </span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight">Formula reference</h1>
        <p className="text-sm text-muted-foreground max-w-2xl">
          Every must-memorize formula in one searchable view. Filter by topic or keyword.
        </p>
      </header>

      <Card className="p-3 flex items-center gap-3 bg-success/5 border-success/30">
        <BookOpen className="h-4 w-4 text-success" />
        <div className="text-xs text-muted-foreground">
          Click a formula card to jump to the topic page with full context.
        </div>
      </Card>

      <Reference />
    </div>
  );
}
