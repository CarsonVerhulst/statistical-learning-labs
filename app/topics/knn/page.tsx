import { topicBySlug } from "@/lib/topics";
import { TopicHeader, Section } from "@/components/topic-page";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MBlock, M } from "@/components/math";
import { KNNLab } from "./lab";

export default function Page() {
  const topic = topicBySlug("knn")!;
  return (
    <div className="space-y-8">
      <TopicHeader topic={topic} />

      <Section kicker="The benchmark" title="Bayes classifier — the lower bound">
        <Card>
          <CardContent className="pt-5">
            <MBlock>{`\\hat y(x) = \\arg\\max_k\\; P(Y=k \\mid X=x)`}</MBlock>
            <p className="text-sm text-muted-foreground mt-2">
              Achieves <strong className="text-foreground">minimum possible test error</strong> (the Bayes rate).
              Unattainable in practice — we don&apos;t know the true conditional distributions.
            </p>
          </CardContent>
        </Card>
      </Section>

      <Section kicker="KNN" title="The simplest plug-in estimator">
        <Card>
          <CardContent className="pt-5">
            <MBlock>{`\\hat P(Y=k \\mid x_0) = \\frac{1}{K} \\sum_{i \\in \\mathcal{N}_K(x_0)} \\mathbb{1}\\{y_i = k\\}`}</MBlock>
            <p className="text-sm text-muted-foreground mt-2">
              Take the <M>{`K`}</M> nearest training points; assign to majority class. Nonparametric — no functional form assumed.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
              <div className="rounded-md border border-border p-3">
                <Badge variant="outline" className="mb-2">K small</Badge>
                <div className="text-sm">Wiggly boundary, low bias, high variance. Sensitive to label noise.</div>
              </div>
              <div className="rounded-md border border-border p-3">
                <Badge variant="outline" className="mb-2">K large</Badge>
                <div className="text-sm">Smoother boundary, higher bias, lower variance. Approaches majority-class rule.</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </Section>

      <Section kicker="Interactive" title="Slide K, watch the boundary smooth out">
        <KNNLab />
      </Section>

      <Section kicker="Watch out" title="Curse of dimensionality">
        <Card className="p-4">
          <p className="text-sm">
            In high dimensions, &quot;nearest&quot; becomes meaningless — distances concentrate. KNN often performs poorly when{" "}
            <M>{`p \\gg 1`}</M>. Standardize features and consider dimension reduction (PCA) first.
          </p>
        </Card>
      </Section>
    </div>
  );
}
