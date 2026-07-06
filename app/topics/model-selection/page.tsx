import { topicBySlug } from "@/lib/topics";
import { TopicHeader, Section } from "@/components/topic-page";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { M } from "@/components/math";

export default function Page() {
  const topic = topicBySlug("model-selection")!;
  return (
    <div className="space-y-8">
      <TopicHeader topic={topic} />

      <Section kicker="Three algorithms" title="Pick a model size, then pick a model">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <Card>
            <CardContent className="pt-5">
              <Badge variant="outline">Best subset</Badge>
              <div className="font-semibold mt-2">All <M>{`2^p`}</M> models</div>
              <p className="text-sm text-muted-foreground mt-2">
                For each <M>{`k = 0, \\dots, p`}</M> keep the best model of that size, then choose among <M>{`p + 1`}</M> finalists via CV / AIC / BIC / Cp / adjusted R².
              </p>
              <p className="text-xs text-warn mt-2 font-medium">
                Never use raw RSS or R² for the final choice — both monotonically favor the largest model.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-5">
              <Badge variant="outline">Forward stepwise</Badge>
              <div className="font-semibold mt-2">Greedy add</div>
              <p className="text-sm text-muted-foreground mt-2">
                Start at <M>{`\\mathcal M_0`}</M>, add the predictor giving largest RSS drop. Once added, never removed. Cost <M>{`\\sim p^2`}</M>.
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                Works when <M>{`p > n`}</M> (best subset doesn&apos;t).
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-5">
              <Badge variant="outline">Backward stepwise</Badge>
              <div className="font-semibold mt-2">Greedy drop</div>
              <p className="text-sm text-muted-foreground mt-2">
                Start at full model, drop the least useful predictor at each step. Requires <M>{`n > p`}</M> to start.
              </p>
            </CardContent>
          </Card>
        </div>
      </Section>

      <Section kicker="Why they disagree" title="Forward ≠ best subset">
        <Card className="p-4 text-sm">
          Forward stepwise&apos;s size-<M>{`k`}</M> model must <strong>contain</strong> its size-<M>{`(k-1)`}</M> model. Best subset has no such restriction, so the two methods can return different size-<M>{`k`}</M> winners. Forward is a greedy approximation, not the exact solution.
        </Card>
      </Section>

      <Section kicker="Selection criteria" title="Different penalties for complexity">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <Card className="p-4">
            <Badge variant="brand" className="mb-2">CV</Badge>
            <div className="text-sm">Direct estimate of test error. Flexible, makes no distributional assumptions. Use 5- or 10-fold.</div>
          </Card>
          <Card className="p-4">
            <Badge variant="outline" className="mb-2">Adjusted R²</Badge>
            <div className="text-sm">Penalizes adding predictors that don&apos;t reduce variance enough.</div>
          </Card>
          <Card className="p-4">
            <Badge variant="outline" className="mb-2">AIC / Cp</Badge>
            <div className="text-sm">Roughly equivalent. Penalty <M>{`2(p+1)`}</M>. Tends to over-select.</div>
          </Card>
          <Card className="p-4">
            <Badge variant="outline" className="mb-2">BIC</Badge>
            <div className="text-sm">Penalty <M>{`(p+1)\\log n`}</M>. Stronger penalty ⇒ <strong>smaller models</strong>. Consistent under correct specification.</div>
          </Card>
        </div>
      </Section>
    </div>
  );
}
