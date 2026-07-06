import { topicBySlug } from "@/lib/topics";
import { TopicHeader, Section } from "@/components/topic-page";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MBlock, M } from "@/components/math";
import { KernelLab } from "./lab";

export default function Page() {
  const topic = topicBySlug("kernel-loess")!;
  return (
    <div className="space-y-8">
      <TopicHeader topic={topic} />

      <Section kicker="Nadaraya–Watson" title="Local averaging">
        <Card>
          <CardContent className="pt-5">
            <MBlock>{`\\hat f(x_0) = \\frac{\\sum_i K_h(x_0, x_i)\\, y_i}{\\sum_i K_h(x_0, x_i)}`}</MBlock>
            <p className="text-sm text-muted-foreground">
              Weighted average of <M>{`y_i`}</M> with weights from a kernel <M>{`K_h`}</M> centered at <M>{`x_0`}</M>.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
              <div className="rounded-md border border-border p-3">
                <Badge variant="outline" className="mb-2">h small</Badge>
                <div className="text-sm">Wiggly fit. Low bias, high variance.</div>
              </div>
              <div className="rounded-md border border-border p-3">
                <Badge variant="outline" className="mb-2">h large</Badge>
                <div className="text-sm">Smooth fit, approaches <M>{`\\bar y`}</M>. High bias, low variance.</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </Section>

      <Section kicker="Interactive" title="Slide bandwidth, watch the smoother breathe">
        <KernelLab />
      </Section>

      <Section kicker="LOESS" title="Local polynomial regression">
        <Card className="p-4 text-sm">
          Fit a low-order polynomial (degree 0/1/2) by weighted least squares using kernel weights.
          Reduces boundary bias compared to NW (which is just degree-0 LOESS). Default in many R plots.
        </Card>
      </Section>
    </div>
  );
}
