import { topicBySlug } from "@/lib/topics";
import { TopicHeader, Section } from "@/components/topic-page";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MBlock, M } from "@/components/math";

export default function Page() {
  const topic = topicBySlug("ensembles")!;
  return (
    <div className="space-y-8">
      <TopicHeader topic={topic} />

      <Section kicker="Bagging" title="Bootstrap + average">
        <Card>
          <CardContent className="pt-5">
            <p className="text-sm">
              Draw <M>{`B`}</M> bootstrap samples, fit a deep tree on each, average (regression) or vote (classification).
              Reduces variance — averaging noisy fits cancels their independent errors.
            </p>
            <MBlock>{`\\hat f_{\\text{bag}}(x) = \\frac{1}{B}\\sum_{b=1}^B \\hat f^{*b}(x)`}</MBlock>
            <p className="text-xs text-muted-foreground mt-2">
              <strong className="text-foreground">OOB error:</strong> each obs is left out of <M>{`\\sim 1/3`}</M> of bootstrap samples; predict from those trees only ⇒ free CV-like estimate.
            </p>
          </CardContent>
        </Card>
      </Section>

      <Section kicker="Random Forest" title="Decorrelate the trees">
        <Card>
          <CardContent className="pt-5">
            <p className="text-sm">
              Bagging + at each split try only a <strong className="text-foreground">random subset of <M>{`m`}</M></strong> of <M>{`p`}</M> predictors.
            </p>
            <ul className="text-sm space-y-1 mt-2">
              <li>Default <M>{`m \\approx \\sqrt p`}</M> (classification), <M>{`m \\approx p/3`}</M> (regression)</li>
              <li>Decorrelates trees ⇒ averaging reduces variance more than bagging</li>
              <li><M>{`m = p`}</M> ⇒ RF reduces to bagging</li>
            </ul>
            <div className="mt-4 rounded-md border border-border bg-muted/30 p-3 text-xs">
              <strong className="text-foreground">Importance measures:</strong> mean decrease accuracy (OOB permutation) or mean decrease Gini (sum of impurity reductions across splits).
            </div>
          </CardContent>
        </Card>
      </Section>

      <Section kicker="Boosting" title="Sequential trees on residuals">
        <Card>
          <CardContent className="pt-5">
            <MBlock>{`\\hat f(x) = \\sum_{b=1}^B \\lambda \\,\\hat f^{(b)}(x)`}</MBlock>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-3">
              <div className="rounded-md border border-border p-3">
                <Badge variant="outline" className="mb-1">B (#trees)</Badge>
                <div className="text-xs">Too few ⇒ underfit. Large B + large λ ⇒ overfit.</div>
              </div>
              <div className="rounded-md border border-border p-3">
                <Badge variant="outline" className="mb-1">λ (shrinkage)</Badge>
                <div className="text-xs">Smaller ⇒ slower learning, lower variance, needs larger B.</div>
              </div>
              <div className="rounded-md border border-border p-3">
                <Badge variant="outline" className="mb-1">d (depth)</Badge>
                <div className="text-xs"><M>{`d=1`}</M> additive; larger <M>{`d`}</M> captures interactions, higher per-tree variance.</div>
              </div>
            </div>
            <p className="text-sm text-muted-foreground mt-3">
              <strong className="text-foreground">Good combo:</strong> large <M>{`B`}</M> + small <M>{`\\lambda`}</M>.
            </p>
          </CardContent>
        </Card>
      </Section>

      <Section kicker="HW8 ranking" title="On a real classification problem">
        <Card>
          <CardContent className="pt-5">
            <table className="w-full text-sm">
              <thead className="text-xs uppercase tracking-widest text-muted-foreground border-b border-border">
                <tr><th className="text-left py-2 font-semibold">Model</th><th className="text-left font-semibold">Test misclass.</th></tr>
              </thead>
              <tbody className="divide-y divide-border">
                <tr><td className="py-2">Random Forest (mtry=3)</td><td className="font-mono text-success">11.6%</td></tr>
                <tr><td className="py-2">Boosting (B=5000, λ=0.01)</td><td className="font-mono">12.0%</td></tr>
                <tr><td className="py-2">Bagging</td><td className="font-mono">13.7%</td></tr>
                <tr><td className="py-2">Single tree</td><td className="font-mono text-danger">14.7%</td></tr>
              </tbody>
            </table>
          </CardContent>
        </Card>
      </Section>
    </div>
  );
}
