import { topicBySlug } from "@/lib/topics";
import { TopicHeader, Section } from "@/components/topic-page";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MBlock, M } from "@/components/math";
import { SVCLab } from "./lab";

export default function Page() {
  const topic = topicBySlug("svc")!;
  return (
    <div className="space-y-8">
      <TopicHeader topic={topic} />

      <Section kicker="Optimization" title="The soft-margin classifier">
        <Card>
          <CardContent className="pt-5">
            <MBlock>{`\\max_{\\beta_0,\\,\\beta,\\,M,\\,\\epsilon}\\; M \\quad\\text{s.t.}\\quad \\sum_{j=1}^p \\beta_j^2 = 1,\\;\\; y_i(\\beta_0 + \\beta^\\top x_i) \\ge M(1 - \\epsilon_i),\\;\\; \\epsilon_i \\ge 0,\\;\\; \\sum_i \\epsilon_i \\le C.`}</MBlock>
            <p className="text-sm text-muted-foreground mt-2">
              <M>{`M`}</M> is the margin width, <M>{`\\epsilon_i`}</M> are slack variables, <M>{`C`}</M> is the total slack budget.
              <strong className="text-foreground"> ISLR convention</strong>: <em>larger C ⇒ more slack allowed ⇒ wider margin ⇒ bias↑, variance↓.</em>
              {" "}(<code className="text-xs">e1071::svm</code>&apos;s <code className="text-xs">cost</code> is the opposite.)
            </p>
          </CardContent>
        </Card>
      </Section>

      <Section kicker="Interactive" title="Slide C, watch the margin breathe">
        <SVCLab />
      </Section>

      <Section kicker="The three regimes" title="What ε tells you about each point">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <Card>
            <CardHeader>
              <Badge variant="success" className="self-start">ε = 0</Badge>
              <CardTitle className="text-base">Correct side of margin</CardTitle>
              <CardDescription>No violation. Functional margin <M>{`y_i(\\beta_0 + \\beta^\\top x_i) \\ge M`}</M>.</CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <Badge variant="warn" className="self-start">0 &lt; ε ≤ 1</Badge>
              <CardTitle className="text-base">Margin violation, classified correctly</CardTitle>
              <CardDescription>Inside the margin slab but on the right side of the hyperplane.</CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <Badge variant="danger" className="self-start">ε &gt; 1</Badge>
              <CardTitle className="text-base">Misclassified</CardTitle>
              <CardDescription>Wrong side of the hyperplane entirely.</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </Section>

      <Section kicker="Role of C" title="Tuning the slack budget">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Card className="p-4">
            <div className="text-xs font-mono text-muted-foreground">C = 0</div>
            <div className="text-sm font-semibold mt-1">Hard margin</div>
            <div className="text-xs text-muted-foreground mt-1">No slack. Only feasible if data is linearly separable.</div>
          </Card>
          <Card className="p-4">
            <div className="text-xs font-mono text-muted-foreground">C ↑</div>
            <div className="text-sm font-semibold mt-1">Wider margin · more SVs</div>
            <div className="text-xs text-muted-foreground mt-1">Bias ↑, variance ↓. More observations affect the boundary.</div>
          </Card>
          <Card className="p-4">
            <div className="text-xs font-mono text-muted-foreground">C ↓</div>
            <div className="text-sm font-semibold mt-1">Narrower margin · fewer SVs</div>
            <div className="text-xs text-muted-foreground mt-1">Bias ↓, variance ↑. Boundary chases close points.</div>
          </Card>
        </div>
      </Section>
    </div>
  );
}
