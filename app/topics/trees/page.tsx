import { topicBySlug } from "@/lib/topics";
import { TopicHeader, Section } from "@/components/topic-page";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MBlock, M } from "@/components/math";
import { TreeLab } from "./lab";

export default function Page() {
  const topic = topicBySlug("trees")!;
  return (
    <div className="space-y-8">
      <TopicHeader topic={topic} />

      <Section kicker="Recursive partitioning" title="Greedy axis-aligned splits">
        <Card>
          <CardContent className="pt-5">
            <p className="text-sm">
              At each node, choose <M>{`(j, s)`}</M> to maximize impurity reduction (Gini / deviance for classification, RSS for regression).
              Predict a constant per leaf. Greedy ⇒ weak predictors that need interaction may never get picked. Easy to interpret.
            </p>
            <MBlock>{`\\text{Cost-complexity:}\\quad \\min_T \\;\\;\\sum_{m=1}^{|T|} \\sum_{i \\in R_m}(y_i - \\hat y_{R_m})^2 + \\alpha\\,|T|`}</MBlock>
            <p className="text-xs text-muted-foreground">Pick <M>{`\\alpha`}</M> (and tree size) by CV. Tie ⇒ smaller tree.</p>
          </CardContent>
        </Card>
      </Section>

      <Section kicker="Interactive" title="Slide depth, watch boundaries chunk up">
        <TreeLab />
      </Section>

      <Section kicker="The famous weakness" title="High variance">
        <Card className="p-4 text-sm">
          A small perturbation in the data can change a top split — and cascade through the entire tree.
          That&apos;s why averaging over many trees (bagging, RF, boosting) crushes single-tree error in practice.
          See <Badge variant="outline" className="ml-1">Ensembles</Badge>.
        </Card>
      </Section>
    </div>
  );
}
