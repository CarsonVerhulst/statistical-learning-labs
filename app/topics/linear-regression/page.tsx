import { topicBySlug } from "@/lib/topics";
import { TopicHeader, Section } from "@/components/topic-page";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MBlock, M } from "@/components/math";

export default function Page() {
  const topic = topicBySlug("linear-regression")!;
  return (
    <div className="space-y-8">
      <TopicHeader topic={topic} />

      <Section kicker="The estimator" title="Normal equations & their assumptions">
        <Card>
          <CardContent className="pt-5">
            <MBlock>{`\\hat\\beta = (X^\\top X)^{-1} X^\\top y, \\qquad \\hat\\sigma^2 = \\frac{\\text{RSS}}{n - p - 1}`}</MBlock>
            <MBlock>{`\\mathrm{Var}(\\hat\\beta) = \\sigma^2 (X^\\top X)^{-1}`}</MBlock>
            <ul className="text-sm space-y-1 mt-2">
              <li>(i) <M>{`E[\\varepsilon] = 0`}</M></li>
              <li>(ii) errors uncorrelated</li>
              <li>(iii) constant variance</li>
              <li>(iv) no perfect multicollinearity</li>
              <li>(v) <M>{`\\varepsilon \\sim N(0, \\sigma^2 I)`}</M> for valid t/F inference</li>
            </ul>
          </CardContent>
        </Card>
      </Section>

      <Section kicker="Quantities & criteria" title="Compare apples to apples">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <Card>
            <CardContent className="pt-5">
              <Badge variant="outline">R² · always rises with predictors</Badge>
              <MBlock>{`R^2 = 1 - \\frac{\\text{RSS}}{\\text{TSS}}`}</MBlock>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-5">
              <Badge variant="outline">Adjusted R²</Badge>
              <MBlock>{`R^2_{\\text{adj}} = 1 - \\frac{(1 - R^2)(n - 1)}{n - p - 1}`}</MBlock>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-5">
              <Badge variant="outline">Mallow&apos;s Cp</Badge>
              <MBlock>{`C_p = \\tfrac{1}{n}\\bigl[\\text{RSS} + 2(p+1)\\hat\\sigma^2\\bigr]`}</MBlock>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-5">
              <Badge variant="outline">AIC / BIC</Badge>
              <MBlock>{`\\text{AIC} \\propto \\text{RSS}/\\hat\\sigma^2 + 2(p+1)`}</MBlock>
              <MBlock>{`\\text{BIC} \\propto \\text{RSS}/\\hat\\sigma^2 + (p+1)\\log n`}</MBlock>
              <p className="text-xs text-muted-foreground mt-1">BIC penalizes more ⇒ smaller models.</p>
            </CardContent>
          </Card>
        </div>
      </Section>

      <Section kicker="Tests" title="F vs t">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <Card>
            <CardContent className="pt-5">
              <div className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">F · overall</div>
              <MBlock>{`F = \\frac{(\\text{TSS} - \\text{RSS})/p}{\\text{RSS}/(n - p - 1)} \\sim F_{p,\\,n-p-1}`}</MBlock>
              <p className="text-xs text-muted-foreground mt-1">Large F ⇒ at least one predictor is useful.</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-5">
              <div className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">t · single coefficient</div>
              <MBlock>{`t_j = \\frac{\\hat\\beta_j}{\\mathrm{SE}(\\hat\\beta_j)} \\sim t_{n-p-1}`}</MBlock>
              <p className="text-xs text-muted-foreground mt-1">Small p ⇒ <M>{`\\beta_j \\ne 0`}</M> holding others fixed.</p>
            </CardContent>
          </Card>
        </div>
      </Section>

      <Section kicker="Categorical predictors" title="k levels → k−1 dummies">
        <Card className="p-4 text-sm">
          The omitted level is the <strong className="text-foreground">baseline</strong>. Dummy coefficients =
          mean difference vs. baseline, holding other predictors fixed.
        </Card>
      </Section>

      <Section kicker="Worked: Prestige" title="Reading R output (practice exam Q11)">
        <Card>
          <CardContent className="pt-5 space-y-2 text-sm">
            <pre className="text-xs bg-muted/40 p-3 rounded-md overflow-x-auto font-mono">{`lm(prestige ~ education + women + type, data = Prestige)

(Intercept) -0.43988    Pr(>|t|) 0.9391
education    4.43388    Pr(>|t|) 1.68e-09
women       -0.05783    Pr(>|t|) 0.0395
typeprof     7.31595    Pr(>|t|) 0.0865
typewc      -3.13070    Pr(>|t|) 0.2780

R² = 0.8066,  Adj R² = 0.7983,  F = 96.95 (p < 2.2e-16)`}</pre>
            <ul className="space-y-2 mt-2">
              <li><strong>Selected:</strong> 3-predictor model (education, women, type).</li>
              <li><strong>Baseline:</strong> <code>bc</code> (blue collar) — the level not shown among the dummies.</li>
              <li><strong>education:</strong> &quot;Holding women & type fixed, each additional year of education is associated with an estimated 4.43-point increase in mean prestige.&quot;</li>
              <li><strong>typeprof:</strong> &quot;Holding education & women fixed, professional jobs have mean prestige 7.32 points higher than blue-collar (baseline).&quot;</li>
              <li><strong>Forward vs subset:</strong> forward stepwise is greedy — once added, can&apos;t be removed; the size-k model must contain the size-(k−1). Best subset has no such restriction, so winners can differ.</li>
            </ul>
          </CardContent>
        </Card>
      </Section>
    </div>
  );
}
