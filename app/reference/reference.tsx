"use client";
import { useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MBlock } from "@/components/math";
import { Search, ArrowUpRight } from "lucide-react";
import Link from "next/link";

interface Formula {
  id: string;
  topic: string;
  topicSlug: string;
  title: string;
  latex: string;
  note?: string;
}

const FORMULAS: Formula[] = [
  // Bias-Variance & CV
  { id: "bv-decomp", topic: "Bias–Variance", topicSlug: "bias-variance", title: "Test error decomposition",
    latex: `\\mathbb{E}[(y_0 - \\hat f(x_0))^2] = \\text{Bias}^2 + \\text{Var} + \\sigma^2_\\varepsilon` },
  { id: "kfold", topic: "Bias–Variance", topicSlug: "bias-variance", title: "K-fold CV",
    latex: `\\mathrm{CV}_{(K)} = \\frac{1}{K}\\sum_{k=1}^{K} \\mathrm{MSE}_k`, note: "After picking λ*, refit on full training data" },

  // Linear regression
  { id: "ols", topic: "Linear regression", topicSlug: "linear-regression", title: "OLS estimator",
    latex: `\\hat\\beta = (X^\\top X)^{-1} X^\\top y, \\quad \\hat\\sigma^2 = \\text{RSS}/(n-p-1)` },
  { id: "var-beta", topic: "Linear regression", topicSlug: "linear-regression", title: "OLS variance",
    latex: `\\mathrm{Var}(\\hat\\beta) = \\sigma^2 (X^\\top X)^{-1}` },
  { id: "r2adj", topic: "Linear regression", topicSlug: "linear-regression", title: "Adjusted R²",
    latex: `R^2_{\\text{adj}} = 1 - \\frac{(1-R^2)(n-1)}{n-p-1}` },
  { id: "cp", topic: "Linear regression", topicSlug: "linear-regression", title: "Mallow's Cp",
    latex: `C_p = \\tfrac{1}{n}(\\text{RSS} + 2(p+1)\\hat\\sigma^2)` },
  { id: "aic", topic: "Linear regression", topicSlug: "linear-regression", title: "AIC",
    latex: `\\text{AIC} = -2\\ell(\\hat\\beta) + 2(p+1)` },
  { id: "bic", topic: "Linear regression", topicSlug: "linear-regression", title: "BIC",
    latex: `\\text{BIC} = -2\\ell(\\hat\\beta) + (p+1)\\log n`, note: "Larger penalty ⇒ smaller models" },
  { id: "f-stat", topic: "Linear regression", topicSlug: "linear-regression", title: "F-statistic (overall)",
    latex: `F = \\frac{(\\text{TSS}-\\text{RSS})/p}{\\text{RSS}/(n-p-1)} \\sim F_{p, n-p-1}` },
  { id: "t-stat", topic: "Linear regression", topicSlug: "linear-regression", title: "t-statistic (single coef)",
    latex: `t_j = \\hat\\beta_j / \\mathrm{SE}(\\hat\\beta_j) \\sim t_{n-p-1}` },

  // Box-Cox
  { id: "boxcox", topic: "Box–Cox", topicSlug: "box-cox", title: "Power transform",
    latex: `y^{(\\lambda)} = \\begin{cases} (y^\\lambda - 1)/\\lambda, & \\lambda \\ne 0 \\\\ \\log y, & \\lambda = 0 \\end{cases}` },

  // Ridge & Lasso
  { id: "ridge", topic: "Ridge & Lasso", topicSlug: "ridge-lasso", title: "Ridge closed form",
    latex: `\\hat\\beta^R = (X^\\top X + \\lambda I)^{-1} X^\\top y` },
  { id: "lasso-obj", topic: "Ridge & Lasso", topicSlug: "ridge-lasso", title: "Lasso objective",
    latex: `\\hat\\beta^L = \\arg\\min_\\beta\\, \\|y - X\\beta\\|^2 + \\lambda \\sum_j |\\beta_j|`, note: "L1 corner ⇒ exact zeros" },

  // PCA / PCR
  { id: "pca", topic: "PCA / PCR", topicSlug: "pca-pcr", title: "Principal component",
    latex: `Z_m = \\phi_m^\\top X, \\quad \\|\\phi_m\\| = 1, \\quad \\mathrm{Var}(Z_m) = \\lambda_m` },
  { id: "pve", topic: "PCA / PCR", topicSlug: "pca-pcr", title: "Proportion variance explained",
    latex: `\\text{PVE}_M = \\sum_{m=1}^M \\lambda_m / \\sum_j \\lambda_j` },

  // GLMs
  { id: "logistic-pi", topic: "GLMs", topicSlug: "glm", title: "Logistic π(x)",
    latex: `\\pi(x) = \\frac{e^{x^\\top\\beta}}{1 + e^{x^\\top\\beta}}` },
  { id: "logistic-or", topic: "GLMs", topicSlug: "glm", title: "Odds ratio",
    latex: `\\text{OR}_j = e^{\\beta_j}, \\quad \\Delta\\% \\text{ odds} = (e^{\\beta_j} - 1) \\times 100\\%` },
  { id: "poisson", topic: "GLMs", topicSlug: "glm", title: "Poisson mean",
    latex: `\\log \\mu = X\\beta \\;\\Longrightarrow\\; \\mu = e^{X\\beta}` },
  { id: "multinom", topic: "GLMs", topicSlug: "glm", title: "Multinomial (nominal)",
    latex: `\\log\\frac{P(Y=k)}{P(Y=1)} = \\beta_{0k} + \\beta_k^\\top x` },
  { id: "propodds", topic: "GLMs", topicSlug: "glm", title: "Proportional odds (ordinal)",
    latex: `\\log\\frac{P(Y \\le k)}{P(Y > k)} = \\beta_{0k} - \\beta^\\top x`, note: "Common slope β" },

  // GoF for GLM
  { id: "deviance", topic: "GLM Goodness of Fit", topicSlug: "glm-gof", title: "Residual deviance",
    latex: `D = 2[\\ell_{\\text{sat}} - \\ell_{\\text{mod}}] \\overset{a}{\\sim} \\chi^2_{n-p-1}`, note: "Large p-value = good fit" },
  { id: "pearson", topic: "GLM Goodness of Fit", topicSlug: "glm-gof", title: "Pearson χ²",
    latex: `\\chi^2_P = \\sum_i (y_i - \\hat\\mu_i)^2 / V(\\hat\\mu_i) \\overset{a}{\\sim} \\chi^2_{n-p-1}` },
  { id: "lrt", topic: "GLM Goodness of Fit", topicSlug: "glm-gof", title: "Nested LRT",
    latex: `D_s - D_l \\overset{a}{\\sim} \\chi^2_{l-s}, \\quad \\mathcal M_s \\subset \\mathcal M_l` },
  { id: "phi", topic: "GLM Goodness of Fit", topicSlug: "glm-gof", title: "Overdispersion plug-in",
    latex: `\\hat\\phi = D/(n-p-1), \\quad \\mathrm{SE}\\,\\times \\sqrt{\\hat\\phi}` },

  // Beyond linearity
  { id: "kernel", topic: "Kernel / LOESS", topicSlug: "kernel-loess", title: "Nadaraya–Watson",
    latex: `\\hat f(x_0) = \\frac{\\sum_i K_h(x_0, x_i)\\, y_i}{\\sum_i K_h(x_0, x_i)}` },

  // KNN / Bayes
  { id: "knn", topic: "KNN & Bayes", topicSlug: "knn", title: "KNN posterior",
    latex: `\\hat P(Y = k \\mid x_0) = \\tfrac{1}{K} \\sum_{i \\in \\mathcal N_K(x_0)} \\mathbb 1\\{y_i = k\\}` },
  { id: "bayes", topic: "KNN & Bayes", topicSlug: "knn", title: "Bayes classifier",
    latex: `\\hat y(x) = \\arg\\max_k P(Y = k \\mid X = x)` },

  // LDA / QDA
  { id: "lda", topic: "LDA & QDA", topicSlug: "lda-qda", title: "LDA discriminant",
    latex: `\\delta_k(x) = x^\\top \\Sigma^{-1}\\mu_k - \\tfrac{1}{2}\\mu_k^\\top \\Sigma^{-1}\\mu_k + \\log \\pi_k` },

  // Trees / SVC
  { id: "tree-cc", topic: "Trees", topicSlug: "trees", title: "Cost-complexity",
    latex: `\\min_T \\sum_{m=1}^{|T|}\\sum_{i \\in R_m} (y_i - \\hat y_{R_m})^2 + \\alpha |T|` },
  { id: "svc", topic: "SVC", topicSlug: "svc", title: "Soft-margin SVC",
    latex: `\\max_{\\beta_0,\\,\\beta,\\,M,\\,\\epsilon}\\, M \\;\\text{s.t.}\\; \\sum \\beta_j^2 = 1,\\; y_i(\\beta_0 + \\beta^\\top x_i) \\ge M(1-\\epsilon_i),\\; \\epsilon_i \\ge 0,\\; \\sum \\epsilon_i \\le C` },

  // Bootstrap
  { id: "boot-se", topic: "Bootstrap", topicSlug: "bootstrap", title: "Bootstrap SE",
    latex: `\\widehat{\\mathrm{SE}}(\\hat\\theta) = \\sqrt{\\tfrac{1}{B-1}\\sum_b (\\hat\\theta^{*b} - \\bar{\\hat\\theta}^*)^2}` },
];

export function Reference() {
  const [q, setQ] = useState("");
  const [topicFilter, setTopicFilter] = useState<string | null>(null);

  const topics = useMemo(() => Array.from(new Set(FORMULAS.map((f) => f.topic))), []);
  const filtered = useMemo(() => {
    const lq = q.toLowerCase();
    return FORMULAS.filter((f) => {
      if (topicFilter && f.topic !== topicFilter) return false;
      if (!lq) return true;
      return (
        f.title.toLowerCase().includes(lq) ||
        f.latex.toLowerCase().includes(lq) ||
        f.topic.toLowerCase().includes(lq) ||
        (f.note ?? "").toLowerCase().includes(lq)
      );
    });
  }, [q, topicFilter]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search formulas, topics, or keywords…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="w-full rounded-md border border-border bg-card px-9 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        <button
          onClick={() => setTopicFilter(null)}
          className={`text-xs px-3 py-1 rounded-full border transition-colors ${topicFilter === null ? "border-brand bg-brand/10 text-brand" : "border-border hover:bg-accent"}`}
        >
          All ({FORMULAS.length})
        </button>
        {topics.map((t) => (
          <button
            key={t}
            onClick={() => setTopicFilter(t === topicFilter ? null : t)}
            className={`text-xs px-3 py-1 rounded-full border transition-colors ${topicFilter === t ? "border-brand bg-brand/10 text-brand" : "border-border hover:bg-accent"}`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {filtered.map((f) => (
          <Link key={f.id} href={`/topics/${f.topicSlug}`} className="group">
            <Card className="p-4 transition-all hover:border-brand hover:shadow-md hover:-translate-y-0.5 h-full">
              <div className="flex items-start justify-between gap-2 mb-2">
                <div>
                  <Badge variant="outline" className="text-[10px] mb-1.5">{f.topic}</Badge>
                  <div className="font-semibold text-sm">{f.title}</div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground/60 group-hover:text-brand transition-colors shrink-0" />
              </div>
              <div className="text-sm">
                <MBlock>{f.latex}</MBlock>
              </div>
              {f.note && <p className="text-xs text-muted-foreground mt-2 italic">{f.note}</p>}
            </Card>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <Card className="p-8 text-center text-muted-foreground text-sm">
          No formulas match — try a different keyword.
        </Card>
      )}
    </div>
  );
}
