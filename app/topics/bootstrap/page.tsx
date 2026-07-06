import { topicBySlug } from "@/lib/topics";
import { TopicHeader, Section } from "@/components/topic-page";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MBlock, M } from "@/components/math";
import { BootstrapLab } from "./lab";

export default function Page() {
  const topic = topicBySlug("bootstrap")!;
  return (
    <div className="space-y-8">
      <TopicHeader topic={topic} />

      <Section kicker="The idea" title="Resample-with-replacement to mimic the sampling distribution">
        <Card>
          <CardContent className="pt-5">
            <p className="text-sm">
              Given an estimator <M>{`\\hat\\theta = T(\\mathbf X)`}</M>, draw <M>{`B`}</M> bootstrap samples
              <M>{`\\;\\mathbf X^{*b}`}</M> (size <M>{`n`}</M>, with replacement) and compute
              <M>{`\\;\\hat\\theta^{*b} = T(\\mathbf X^{*b})`}</M>.
            </p>
            <MBlock>{`\\widehat{\\mathrm{SE}}(\\hat\\theta) = \\sqrt{\\frac{1}{B-1}\\sum_{b=1}^B (\\hat\\theta^{*b} - \\bar{\\hat\\theta}^*)^2}`}</MBlock>
            <p className="text-sm text-muted-foreground">
              The empirical spread across bootstrap replicates approximates the sampling spread of <M>{`\\hat\\theta`}</M> — no distributional assumptions needed.
            </p>
          </CardContent>
        </Card>
      </Section>

      <Section kicker="Interactive" title="Watch the bootstrap distribution form">
        <BootstrapLab />
      </Section>

      <Section kicker="Where it's used" title="Beyond just SEs">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <Card className="p-4">
            <Badge variant="outline" className="mb-2">SE / CI</Badge>
            <div className="text-sm">SE for any estimator — sample correlation, ratio, regression coefficient — without knowing its formula.</div>
          </Card>
          <Card className="p-4">
            <Badge variant="outline" className="mb-2">Bagging / OOB</Badge>
            <div className="text-sm">The bootstrap inside bagging gives ~63.2% inclusion per replicate; the rest are OOB and form a free CV-like estimate.</div>
          </Card>
        </div>
      </Section>
    </div>
  );
}
