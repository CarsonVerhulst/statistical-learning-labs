import { topicBySlug } from "@/lib/topics";
import { TopicHeader, Section } from "@/components/topic-page";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { M } from "@/components/math";
import { ImputationLab } from "./lab";

export default function Page() {
  const topic = topicBySlug("missing-data")!;
  return (
    <div className="space-y-8">
      <TopicHeader topic={topic} />

      <Section kicker="Mechanisms" title="Why is the value missing?">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <Card>
            <CardContent className="pt-5">
              <Badge variant="success">MCAR</Badge>
              <div className="font-semibold mt-2">Missing completely at random</div>
              <p className="text-sm text-muted-foreground mt-1">
                Missingness is independent of <em>everything</em> — observed and unobserved. Complete-case analysis is unbiased (just less efficient).
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-5">
              <Badge variant="warn">MAR</Badge>
              <div className="font-semibold mt-2">Missing at random</div>
              <p className="text-sm text-muted-foreground mt-1">
                Missingness depends on <em>observed</em> variables but not on the missing value itself. Imputation using observed predictors works.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-5">
              <Badge variant="danger">MNAR</Badge>
              <div className="font-semibold mt-2">Missing not at random</div>
              <p className="text-sm text-muted-foreground mt-1">
                Missingness depends on the unobserved value itself (e.g. high earners refusing to report income). Standard imputation is biased.
              </p>
            </CardContent>
          </Card>
        </div>
      </Section>

      <Section kicker="What not to do" title="Two seductive but flawed approaches">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <Card className="p-4">
            <Badge variant="outline" className="mb-2">Complete-case</Badge>
            <div className="text-sm">Drop any row with a missing value. Always loses data; only unbiased under MCAR.</div>
          </Card>
          <Card className="p-4">
            <Badge variant="outline" className="mb-2">Available-case</Badge>
            <div className="text-sm">Different analyses on different subsets — pairwise stats can be incompatible (covariance matrix can become non-PSD).</div>
          </Card>
        </div>
      </Section>

      <Section kicker="Simple imputation strategies" title="Single-value fills">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Card className="p-4">
            <Badge variant="outline" className="mb-2">Mean / median imputation</Badge>
            <div className="text-sm">Replace with column mean. Easy; <strong>shrinks variance</strong> and biases correlations toward zero.</div>
          </Card>
          <Card className="p-4">
            <Badge variant="outline" className="mb-2">Last value carried forward</Badge>
            <div className="text-sm">Use the last observed value (longitudinal data). Implicitly assumes no change since last measurement.</div>
          </Card>
          <Card className="p-4">
            <Badge variant="outline" className="mb-2">Indicator for missingness</Badge>
            <div className="text-sm">Add a dummy variable <M>{`I(\\text{missing})`}</M> + impute. Lets the model learn whether missingness itself is informative.</div>
          </Card>
          <Card className="p-4">
            <Badge variant="outline" className="mb-2">Regression imputation</Badge>
            <div className="text-sm">Predict missing values from observed predictors. <strong>Add noise</strong> to preserve variability — otherwise standard errors are too small.</div>
          </Card>
          <Card className="p-4">
            <Badge variant="outline" className="mb-2">Hot-deck / matching</Badge>
            <div className="text-sm">For each missing value, copy from a randomly-chosen similar respondent.</div>
          </Card>
          <Card className="p-4">
            <Badge variant="outline" className="mb-2">Logical / domain rules</Badge>
            <div className="text-sm">When the missing value is logically determined (e.g. # children = 0 implies child-age = NA → 0).</div>
          </Card>
        </div>
      </Section>

      <Section kicker="Interactive" title="See mean imputation distort the joint distribution">
        <ImputationLab />
      </Section>
    </div>
  );
}
