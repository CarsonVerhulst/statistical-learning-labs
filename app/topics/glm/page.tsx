import { topicBySlug } from "@/lib/topics";
import { TopicHeader, Section } from "@/components/topic-page";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MBlock, M } from "@/components/math";
import { LogisticLab } from "./logistic-lab";

export default function Page() {
  const topic = topicBySlug("glm")!;
  return (
    <div className="space-y-8">
      <TopicHeader topic={topic} />

      <Section kicker="The framework" title="Three components of every GLM">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <Card>
            <CardContent className="pt-5">
              <Badge variant="outline">1 · Random</Badge>
              <div className="font-semibold mt-2">Distribution</div>
              <div className="text-sm text-muted-foreground mt-1">
                <M>{`Y \\sim`}</M> exponential family with <M>{`E[Y] = \\mu`}</M>.
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-5">
              <Badge variant="outline">2 · Systematic</Badge>
              <div className="font-semibold mt-2">Linear predictor</div>
              <MBlock>{`\\eta = X\\beta`}</MBlock>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-5">
              <Badge variant="outline">3 · Link</Badge>
              <div className="font-semibold mt-2">Connects μ to η</div>
              <MBlock>{`g(\\mu) = \\eta`}</MBlock>
              <div className="text-xs text-muted-foreground">monotone & differentiable</div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardContent className="pt-5">
            <div className="text-sm font-semibold mb-3">Canonical links</div>
            <div className="overflow-x-auto">
              <table className="text-sm w-full">
                <thead>
                  <tr className="border-b border-border text-xs text-muted-foreground uppercase tracking-widest">
                    <th className="text-left font-semibold py-2">Distribution</th>
                    <th className="text-left font-semibold py-2">Canonical link</th>
                    <th className="text-left font-semibold py-2">Use case</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr><td className="py-2">Normal</td><td><M>{`\\mu`}</M> (identity)</td><td className="text-muted-foreground">continuous</td></tr>
                  <tr><td className="py-2">Bernoulli / Binomial</td><td><M>{`\\log\\frac{\\mu}{1-\\mu}`}</M> (logit)</td><td className="text-muted-foreground">binary / proportion</td></tr>
                  <tr><td className="py-2">Poisson</td><td><M>{`\\log \\mu`}</M></td><td className="text-muted-foreground">counts</td></tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </Section>

      <Section kicker="Logistic interactive" title="Sigmoid, odds ratio, % change">
        <LogisticLab />
      </Section>

      <Section kicker="Poisson regression" title="Counts on log scale">
        <Card>
          <CardContent className="pt-5">
            <MBlock>{`\\log \\mu = X\\beta \\quad\\Longrightarrow\\quad \\mu = e^{X\\beta}`}</MBlock>
            <p className="text-sm text-muted-foreground">
              A 1-unit increase in <M>{`X_j`}</M> (others fixed) multiplies the expected count by <M>{`e^{\\beta_j}`}</M>.
              Variance equals mean — when it doesn&apos;t, you have <strong className="text-foreground">overdispersion</strong>.
            </p>
          </CardContent>
        </Card>
      </Section>

      <Section kicker="Multinomial vs Proportional Odds" title="Pick by response type">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <Card>
            <CardContent className="pt-5">
              <Badge variant="outline">Multinomial · nominal</Badge>
              <div className="font-semibold mt-2">K−1 logits vs. baseline</div>
              <MBlock>{`\\log\\frac{P(Y=k)}{P(Y=1)} = \\beta_{0k} + \\beta_k^\\top x`}</MBlock>
              <p className="text-xs text-muted-foreground mt-1">Each non-baseline class has its <strong>own</strong> slope vector.</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-5">
              <Badge variant="brand">Proportional Odds · ordinal</Badge>
              <div className="font-semibold mt-2">Cumulative logits, common slope</div>
              <MBlock>{`\\log\\frac{P(Y \\le k)}{P(Y > k)} = \\beta_{0k} - \\beta^\\top x`}</MBlock>
              <p className="text-xs text-muted-foreground mt-1">Common <M>{`\\beta`}</M> across cutpoints — fewer parameters, more efficient when ordering is real.</p>
            </CardContent>
          </Card>
        </div>
      </Section>
    </div>
  );
}
