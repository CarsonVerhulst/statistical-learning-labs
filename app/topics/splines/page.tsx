import { topicBySlug } from "@/lib/topics";
import { TopicHeader, Section } from "@/components/topic-page";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MBlock, M } from "@/components/math";
import { SplinesLab } from "./lab";

export default function Page() {
  const topic = topicBySlug("splines")!;
  return (
    <div className="space-y-8">
      <TopicHeader topic={topic} />

      <Section kicker="Three parametric expansions" title="Expand X into a basis, fit OLS">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <Card>
            <CardContent className="pt-5">
              <Badge variant="outline">Polynomial</Badge>
              <MBlock>{`Y = \\sum_{d=0}^{D} \\beta_d X^d + \\varepsilon`}</MBlock>
              <p className="text-sm text-muted-foreground">Tune <M>{`D`}</M> by CV. High <M>{`D`}</M>: low bias, high variance, awful at boundaries (Runge phenomenon).</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-5">
              <Badge variant="outline">Step functions</Badge>
              <p className="text-sm text-muted-foreground mt-2">
                Cut <M>{`X`}</M> into bins via <M>{`c_1 < \\cdots < c_K`}</M>; constant per bin. Discontinuous at boundaries.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-5">
              <Badge variant="brand">Regression splines</Badge>
              <p className="text-sm text-muted-foreground mt-2">
                Piecewise polynomials of degree <M>{`d`}</M> joined smoothly at <M>{`K`}</M> knots — continuity of value + 1st & 2nd derivatives. Tune knots & degree.
              </p>
            </CardContent>
          </Card>
        </div>
      </Section>

      <Section kicker="Interactive" title="Polynomial vs splines on a curvy truth">
        <SplinesLab />
      </Section>
    </div>
  );
}
