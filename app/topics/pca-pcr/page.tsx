import { topicBySlug } from "@/lib/topics";
import { TopicHeader, Section } from "@/components/topic-page";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MBlock, M } from "@/components/math";
import { PCALab } from "./lab";

export default function Page() {
  const topic = topicBySlug("pca-pcr")!;
  return (
    <div className="space-y-8">
      <TopicHeader topic={topic} />

      <Section kicker="PCA" title="Find directions of maximum variance">
        <Card>
          <CardContent className="pt-5">
            <MBlock>{`Z_m = \\phi_m^\\top X, \\quad \\|\\phi_m\\| = 1, \\quad \\mathrm{Var}(Z_m) = \\lambda_m`}</MBlock>
            <p className="text-sm text-muted-foreground">
              <M>{`\\phi_m`}</M> is the eigenvector of <M>{`\\hat\\Sigma`}</M> with the <M>{`m`}</M>-th largest eigenvalue.
              PCs are mutually uncorrelated. <strong className="text-foreground">Standardize first</strong> if predictors are on different scales — PCA is variance-based.
            </p>
            <MBlock>{`\\text{PVE by first } M = \\frac{\\sum_{m=1}^{M} \\lambda_m}{\\sum_j \\lambda_j}`}</MBlock>
          </CardContent>
        </Card>
      </Section>

      <Section kicker="Interactive" title="Scree plot & projection onto first two PCs">
        <PCALab />
      </Section>

      <Section kicker="PCR" title="Regress on the first M PCs">
        <Card>
          <CardContent className="pt-5">
            <p className="text-sm">
              Form <M>{`Z_1, \\dots, Z_M`}</M>, regress <M>{`Y`}</M> on those — that&apos;s PCR. It&apos;s a dimension-reduction
              regularizer alternative to ridge/lasso.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
              <div className="rounded-md border border-border p-3">
                <Badge variant="warn" className="mb-2">Unsupervised</Badge>
                <div className="text-sm">PCs use only <M>{`X`}</M>. Can miss directions that matter for predicting <M>{`Y`}</M>.</div>
              </div>
              <div className="rounded-md border border-border p-3">
                <Badge variant="brand" className="mb-2">Bias-variance lever</Badge>
                <div className="text-sm"><M>{`M \\downarrow`}</M> ⇒ bias ↑, variance ↓. <M>{`M = p`}</M> recovers OLS.</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </Section>
    </div>
  );
}
