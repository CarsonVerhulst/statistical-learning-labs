import { topicBySlug } from "@/lib/topics";
import { TopicHeader, Section } from "@/components/topic-page";
import { Card, CardContent } from "@/components/ui/card";
import { MBlock, M } from "@/components/math";
import { LDAQDALab } from "./lab";

export default function Page() {
  const topic = topicBySlug("lda-qda")!;
  return (
    <div className="space-y-8">
      <TopicHeader topic={topic} />

      <Section kicker="The setup" title="Generative classifiers">
        <Card>
          <CardContent className="pt-5">
            <MBlock>{`X \\mid Y=k \\;\\sim\\; \\mathcal{N}(\\mu_k, \\Sigma_k)`}</MBlock>
            <p className="text-sm text-muted-foreground mt-1">
              Apply Bayes&apos; rule with class priors <M>{`\\pi_k`}</M>:
            </p>
            <MBlock>{`\\hat y(x) = \\arg\\max_k \\;\\;-\\tfrac12 (x-\\mu_k)^\\top \\Sigma_k^{-1}(x-\\mu_k) - \\tfrac12 \\log|\\Sigma_k| + \\log\\pi_k`}</MBlock>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <Card>
            <CardContent className="pt-5">
              <div className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">LDA</div>
              <div className="text-base font-semibold mt-1">Shared <M>{`\\Sigma`}</M> across classes</div>
              <div className="text-sm text-muted-foreground mt-2">
                Quadratic terms cancel ⇒ <strong className="text-foreground">linear</strong> decision boundary.
                Discriminant: <M>{`\\delta_k(x) = x^\\top \\Sigma^{-1}\\mu_k - \\tfrac12 \\mu_k^\\top \\Sigma^{-1}\\mu_k + \\log\\pi_k`}</M>.
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-5">
              <div className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">QDA</div>
              <div className="text-base font-semibold mt-1">Class-specific <M>{`\\Sigma_k`}</M></div>
              <div className="text-sm text-muted-foreground mt-2">
                More parameters ⇒ <strong className="text-foreground">quadratic</strong> boundary. Lower bias, higher variance.
                Better when boundaries truly curve and <M>{`n`}</M> is large.
              </div>
            </CardContent>
          </Card>
        </div>
      </Section>

      <Section kicker="Interactive" title="Toggle Σ assumption, watch the boundary change">
        <LDAQDALab />
      </Section>

      <Section kicker="When to use which" title="Rule of thumb">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Card className="p-4">
            <div className="text-xs font-mono text-muted-foreground">LDA wins</div>
            <div className="text-sm mt-1">When boundaries are roughly linear, classes share covariance, or <M>{`n`}</M> is small.</div>
          </Card>
          <Card className="p-4">
            <div className="text-xs font-mono text-muted-foreground">QDA wins</div>
            <div className="text-sm mt-1">When boundaries truly curve and you have enough data per class to estimate each <M>{`\\Sigma_k`}</M>.</div>
          </Card>
        </div>
      </Section>
    </div>
  );
}
