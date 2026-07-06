import { topicBySlug } from "@/lib/topics";
import { TopicHeader, Section } from "@/components/topic-page";
import { Card, CardContent } from "@/components/ui/card";
import { MBlock, M } from "@/components/math";
import { RidgeLassoLab } from "./lab";

export default function Page() {
  const topic = topicBySlug("ridge-lasso")!;
  return (
    <div className="space-y-8">
      <TopicHeader topic={topic} />

      <Section kicker="Two penalties" title="L₂ shrinks · L₁ zeros">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <Card>
            <CardContent className="pt-5">
              <div className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Ridge (L₂)</div>
              <MBlock>{`\\hat\\beta^R = \\arg\\min_\\beta \\;\\|y - X\\beta\\|^2 + \\lambda \\sum_{j=1}^p \\beta_j^2`}</MBlock>
              <MBlock>{`\\hat\\beta^R = (X^\\top X + \\lambda I)^{-1} X^\\top y`}</MBlock>
              <p className="text-sm text-muted-foreground mt-1">
                Closed-form. Shrinks coefficients smoothly toward zero but <strong className="text-foreground">never sets them exactly to zero</strong>.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-5">
              <div className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Lasso (L₁)</div>
              <MBlock>{`\\hat\\beta^L = \\arg\\min_\\beta \\;\\|y - X\\beta\\|^2 + \\lambda \\sum_{j=1}^p |\\beta_j|`}</MBlock>
              <p className="text-sm text-muted-foreground mt-3">
                The corner of the L₁ ball at axes ⇒ some <M>{`\\hat\\beta_j = 0`}</M> exactly ⇒ <strong className="text-foreground">automatic variable selection</strong>.
              </p>
            </CardContent>
          </Card>
        </div>
      </Section>

      <Section kicker="Interactive" title="Watch coefficient paths bend toward zero">
        <RidgeLassoLab />
      </Section>

      <Section kicker="Practical" title="Three things to remember">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Card className="p-4">
            <div className="text-xs font-mono text-muted-foreground">Standardize first</div>
            <div className="text-sm mt-1">Penalty is scale-dependent — center & rescale predictors before fitting.</div>
          </Card>
          <Card className="p-4">
            <div className="text-xs font-mono text-muted-foreground">λ via CV</div>
            <div className="text-sm mt-1">Pick <M>{`\\lambda^*`}</M> by K-fold CV, then <strong>refit on full training data</strong>.</div>
          </Card>
          <Card className="p-4">
            <div className="text-xs font-mono text-muted-foreground">Bias / Var lever</div>
            <div className="text-sm mt-1"><M>{`\\lambda \\uparrow`}</M> ⇒ bias ↑, variance ↓. <M>{`\\lambda = 0`}</M> recovers OLS.</div>
          </Card>
        </div>
      </Section>
    </div>
  );
}
