import { topicBySlug } from "@/lib/topics";
import { TopicHeader, Section } from "@/components/topic-page";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MBlock, M } from "@/components/math";

export default function Page() {
  const topic = topicBySlug("box-cox")!;
  return (
    <div className="space-y-8">
      <TopicHeader topic={topic} />

      <Section kicker="The transform" title="Power family for the response">
        <Card>
          <CardContent className="pt-5">
            <MBlock>{`y^{(\\lambda)} = \\begin{cases} \\dfrac{y^\\lambda - 1}{\\lambda}, & \\lambda \\ne 0 \\\\ \\log y, & \\lambda = 0 \\end{cases}`}</MBlock>
            <p className="text-sm text-muted-foreground">
              Continuous family. Choose <M>{`\\lambda`}</M> by maximum (profile) likelihood.
              The log-likelihood is plotted across <M>{`\\lambda`}</M> values; pick the maximizer or any value in the CI.
            </p>
          </CardContent>
        </Card>
      </Section>

      <Section kicker="When to apply" title="Common motivations">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <Card className="p-4">
            <Badge variant="outline" className="mb-2">Normality</Badge>
            <div className="text-sm">Stabilize residual distribution; helps t / F inference.</div>
          </Card>
          <Card className="p-4">
            <Badge variant="outline" className="mb-2">Equal variance</Badge>
            <div className="text-sm">Fix funnel-shaped residual plots (mean–variance dependence).</div>
          </Card>
          <Card className="p-4">
            <Badge variant="outline" className="mb-2">Linearity</Badge>
            <div className="text-sm">Curved <M>{`Y`}</M> vs. <M>{`X`}</M> can become linear after transform.</div>
          </Card>
        </div>
      </Section>

      <Section kicker="Reading the CI" title="Round to a clean λ when possible">
        <Card className="p-4 text-sm">
          If the CI on <M>{`\\lambda`}</M> contains a clean value, pick that for interpretability:
          <ul className="mt-2 ml-4 list-disc">
            <li><M>{`\\lambda = 0`}</M> ⇒ log <M>{`y`}</M></li>
            <li><M>{`\\lambda = 1/2`}</M> ⇒ <M>{`\\sqrt y`}</M></li>
            <li><M>{`\\lambda = 1`}</M> ⇒ no transform needed</li>
            <li><M>{`\\lambda = -1`}</M> ⇒ <M>{`1/y`}</M></li>
          </ul>
          Box-Cox requires <M>{`y > 0`}</M>. Use Yeo-Johnson if <M>{`y`}</M> can be zero or negative.
        </Card>
      </Section>
    </div>
  );
}
