import { topicBySlug } from "@/lib/topics";
import { TopicHeader, Section } from "@/components/topic-page";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MBlock, M } from "@/components/math";

export default function Page() {
  const topic = topicBySlug("glm-gof")!;
  return (
    <div className="space-y-8">
      <TopicHeader topic={topic} />

      <Section kicker="Direction trap" title="Big p-value = good fit">
        <Card className="border-warn/40 bg-warn/5">
          <CardContent className="pt-5">
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="warn">Watch this</Badge>
              <span className="text-sm font-semibold">Easy to flip in your head under exam pressure</span>
            </div>
            <p className="text-sm">
              <M>{`H_0`}</M>: model is adequate. <strong>Large p-value ⇒ FAIL to reject ⇒ good fit.</strong>{" "}
              Small p-value ⇒ reject ⇒ poor fit.
            </p>
          </CardContent>
        </Card>
      </Section>

      <Section kicker="Three tests" title="Deviance, Pearson, nested LRT">
        <Card>
          <CardContent className="pt-5">
            <div className="text-xs uppercase tracking-widest text-muted-foreground font-semibold mb-1">Residual deviance</div>
            <MBlock>{`D = 2\\bigl[\\ell_{\\text{sat}} - \\ell_{\\text{mod}}\\bigr] \\;\\overset{a}{\\sim}\\; \\chi^2_{n-p-1}`}</MBlock>
            <p className="text-sm text-muted-foreground">
              Twice the log-likelihood gap to the saturated model. Asymptotic distribution holds for{" "}
              <strong className="text-foreground">grouped binomial / large counts</strong>; not reliable for ungrouped binary.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-5">
            <div className="text-xs uppercase tracking-widest text-muted-foreground font-semibold mb-1">Pearson χ²</div>
            <MBlock>{`\\chi^2_P = \\sum_i \\frac{(y_i - \\hat\\mu_i)^2}{V(\\hat\\mu_i)} \\;\\overset{a}{\\sim}\\; \\chi^2_{n-p-1}`}</MBlock>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-5">
            <div className="text-xs uppercase tracking-widest text-muted-foreground font-semibold mb-1">Nested LRT (deviance test)</div>
            <MBlock>{`D_s - D_l \\;\\overset{a}{\\sim}\\; \\chi^2_{l - s} \\quad (\\mathcal M_s \\subset \\mathcal M_l)`}</MBlock>
            <p className="text-sm text-muted-foreground">
              Compare smaller model <M>{`\\mathcal M_s`}</M> to larger <M>{`\\mathcal M_l`}</M>. Small p-value ⇒ larger model needed.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-5">
            <div className="text-xs uppercase tracking-widest text-muted-foreground font-semibold mb-1">AIC (non-nested OK)</div>
            <MBlock>{`\\text{AIC} = -2\\ell(\\hat\\beta) + 2(p+1)`}</MBlock>
            <p className="text-sm text-muted-foreground">Lower is better. Useful for non-nested model comparison where LRT doesn&apos;t apply.</p>
          </CardContent>
        </Card>
      </Section>

      <Section kicker="Overdispersion" title="When variance exceeds the assumed structure">
        <Card>
          <CardContent className="pt-5">
            <p className="text-sm">
              Symptom: <M>{`D \\gg n - p - 1`}</M>. Causes: heterogeneity, clustering, omitted predictors, wrong link.
              Consequence: SEs too small ⇒ <strong className="text-foreground">false significance</strong>.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
              <div className="rounded-md border border-border p-3">
                <Badge variant="outline" className="mb-2">Plug-in</Badge>
                <MBlock>{`\\hat\\phi = \\frac{D}{n - p - 1} \\quad\\text{or}\\quad \\frac{\\chi^2_P}{n - p - 1}`}</MBlock>
                <p className="text-xs text-muted-foreground">Inflate SEs by <M>{`\\sqrt{\\hat\\phi}`}</M>. <M>{`\\hat\\beta`}</M> unchanged.</p>
              </div>
              <div className="rounded-md border border-border p-3">
                <Badge variant="outline" className="mb-2">Quasi-likelihood</Badge>
                <MBlock>{`\\mathrm{Var}(Y) = \\phi V(\\mu)`}</MBlock>
                <p className="text-xs text-muted-foreground">Specify only mean and variance; <M>{`\\phi`}</M> estimated from data.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </Section>
    </div>
  );
}
