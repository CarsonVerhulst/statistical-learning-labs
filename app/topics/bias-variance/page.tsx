import { topicBySlug } from "@/lib/topics";
import { TopicHeader, Section } from "@/components/topic-page";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MBlock, M } from "@/components/math";
import { BiasVarianceLab } from "./lab";

export default function Page() {
  const topic = topicBySlug("bias-variance")!;
  return (
    <div className="space-y-8">
      <TopicHeader topic={topic} />

      <Section kicker="The decomposition" title="Test error pulls apart cleanly">
        <Card>
          <CardContent className="pt-5">
            <MBlock>{`\\mathbb{E}\\!\\left[(y_0 - \\hat f(x_0))^2\\right] \\;=\\; \\underbrace{\\bigl(\\mathbb{E}\\hat f(x_0) - f(x_0)\\bigr)^2}_{\\text{Bias}^2} \\;+\\; \\underbrace{\\mathrm{Var}(\\hat f(x_0))}_{\\text{Variance}} \\;+\\; \\underbrace{\\sigma_\\varepsilon^2}_{\\text{irreducible}}`}</MBlock>
            <p className="text-sm text-muted-foreground mt-2">
              As model flexibility grows: <strong className="text-foreground">bias falls</strong>,{" "}
              <strong className="text-foreground">variance rises</strong>, and the test MSE traces a U-shape.
              Train MSE drops monotonically — that&apos;s why we cross-validate, not look at training error.
            </p>
          </CardContent>
        </Card>
      </Section>

      <Section kicker="Interactive" title="Move flexibility, watch the U-shape emerge">
        <BiasVarianceLab />
      </Section>

      <Section kicker="Cross-validation" title="K-fold trades bias vs variance of the estimate itself">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <Card>
            <CardHeader>
              <Badge variant="outline" className="self-start">Validation set</Badge>
              <CardTitle className="text-base">50/50 split</CardTitle>
              <CardDescription>High variance estimate; tends to <em>over</em>estimate test error since you fit on only half the data.</CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <Badge variant="outline" className="self-start">LOOCV</Badge>
              <CardTitle className="text-base"><M>K = n</M></CardTitle>
              <CardDescription>Low bias (almost full training), high variance (correlated fits), expensive.</CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <Badge variant="brand" className="self-start">K-fold (sweet spot)</Badge>
              <CardTitle className="text-base"><M>{`K = 5 \\text{ or } 10`}</M></CardTitle>
              <CardDescription>Best bias-variance compromise for the CV estimate. After picking <M>{`\\lambda^*`}</M>, <strong>refit on the full training set</strong>.</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </Section>

      <Section kicker="Direction cheatsheet" title="Which way does the lever move bias?">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            ["Polynomial degree ↑", "Bias ↓ · Var ↑"],
            ["# Knots / spline df ↑", "Bias ↓ · Var ↑"],
            ["Kernel bandwidth h ↓", "Bias ↓ · Var ↑"],
            ["KNN K ↓", "Bias ↓ · Var ↑"],
            ["Ridge/Lasso λ ↑", "Bias ↑ · Var ↓"],
            ["PCR M ↑", "Bias ↓ · Var ↑"],
            ["Tree depth ↑", "Bias ↓ · Var ↑"],
            ["SVC C ↑ (ISLR)", "Bias ↑ · Var ↓"],
          ].map(([lever, dir]) => (
            <Card key={lever} className="p-4">
              <div className="text-xs font-mono text-muted-foreground">{lever}</div>
              <div className="text-sm font-semibold mt-1">{dir}</div>
            </Card>
          ))}
        </div>
      </Section>
    </div>
  );
}
