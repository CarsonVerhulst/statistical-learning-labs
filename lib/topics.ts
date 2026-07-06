export type TopicCategory =
  | "foundations"
  | "regression"
  | "regularization"
  | "glm"
  | "nonlinear"
  | "classification"
  | "ensemble"
  | "extras";

export interface Topic {
  slug: string;
  title: string;
  short: string;
  category: TopicCategory;
  blurb: string;
  lever: string;
  status: "ready" | "wip";
  tags?: string[];
}

export const CATEGORIES: Record<TopicCategory, { label: string; color: string }> = {
  foundations: { label: "Foundations", color: "from-sky-500 to-cyan-400" },
  regression:  { label: "Regression",  color: "from-blue-500 to-indigo-500" },
  regularization: { label: "Regularization", color: "from-violet-500 to-fuchsia-500" },
  glm:         { label: "GLMs",        color: "from-amber-500 to-orange-500" },
  nonlinear:   { label: "Beyond Linear", color: "from-emerald-500 to-teal-500" },
  classification: { label: "Classification", color: "from-rose-500 to-pink-500" },
  ensemble:    { label: "Trees & Ensembles", color: "from-lime-500 to-emerald-500" },
  extras:      { label: "Extras",      color: "from-zinc-500 to-slate-500" },
};

export const TOPICS: Topic[] = [
  { slug: "bias-variance",   title: "Bias–Variance & CV", short: "MSE = Bias² + Var + σ²", category: "foundations",
    blurb: "Decompose test error and watch CV pick the right flexibility.",
    lever: "Flexibility", status: "ready", tags: ["bias", "variance", "cv", "loocv", "k-fold"] },
  { slug: "linear-regression", title: "Linear Regression", short: "OLS, R², F-test, t-test", category: "regression",
    blurb: "OLS estimator, assumptions, F vs t tests, R² and adjusted R².",
    lever: "Predictors", status: "ready", tags: ["ols", "regression"] },
  { slug: "model-selection", title: "Model Selection", short: "Subset, forward, backward, AIC/BIC", category: "regression",
    blurb: "Best subset vs greedy stepwise; AIC, BIC, Cp, adjusted R².",
    lever: "# predictors / criterion", status: "ready", tags: ["subset", "stepwise"] },
  { slug: "ridge-lasso",     title: "Ridge & Lasso",      short: "L₂ shrinks; L₁ zeros", category: "regularization",
    blurb: "Watch coefficients shrink and disappear as λ grows.",
    lever: "λ", status: "ready", tags: ["ridge", "lasso", "regularization"] },
  { slug: "pca-pcr",         title: "PCA & PCR",          short: "Unsupervised → regress", category: "regularization",
    blurb: "Principal components, scree plots, PVE, PCR.",
    lever: "M components", status: "ready", tags: ["pca", "pcr"] },
  { slug: "glm",             title: "GLMs",               short: "Logistic · Poisson · Multinomial · Prop. Odds", category: "glm",
    blurb: "Three components; canonical links; odds-ratio interpretations.",
    lever: "Link function", status: "ready", tags: ["logistic", "poisson", "glm"] },
  { slug: "glm-gof",         title: "GLM Goodness of Fit", short: "Deviance, Pearson, LRT", category: "glm",
    blurb: "Residual deviance, Pearson χ², nested LRT, overdispersion.",
    lever: "Model size", status: "ready", tags: ["deviance", "overdispersion"] },
  { slug: "splines",         title: "Polynomials & Splines", short: "Polys, steps, splines", category: "nonlinear",
    blurb: "Basis expansions and how knot count moves bias-variance.",
    lever: "Degree / # knots", status: "ready", tags: ["splines", "polynomial"] },
  { slug: "kernel-loess",    title: "Kernel & LOESS",     short: "Local averaging", category: "nonlinear",
    blurb: "Nadaraya–Watson and LOESS — bandwidth controls smoothness.",
    lever: "Bandwidth h", status: "ready", tags: ["kernel", "loess"] },
  { slug: "knn",             title: "KNN & Bayes",        short: "Nearest neighbors", category: "classification",
    blurb: "Bayes classifier baseline; KNN K-slider on a 2D dataset.",
    lever: "K", status: "ready", tags: ["knn", "bayes", "classifier"] },
  { slug: "lda-qda",         title: "LDA & QDA",          short: "Linear vs quadratic", category: "classification",
    blurb: "Shared vs class-specific covariance matrices, boundary shape.",
    lever: "Σ assumption", status: "ready", tags: ["lda", "qda"] },
  { slug: "trees",           title: "Decision Trees",     short: "Recursive partitions", category: "ensemble",
    blurb: "Greedy splits, pruning, cost-complexity α.",
    lever: "Depth / α", status: "ready", tags: ["tree", "cart"] },
  { slug: "ensembles",       title: "Bagging · RF · Boosting", short: "Aggregate weak learners", category: "ensemble",
    blurb: "Bagging averages, RF decorrelates, boosting fits residuals.",
    lever: "B, mtry, λ, depth", status: "ready", tags: ["bagging", "random-forest", "boosting"] },
  { slug: "svc",             title: "Support Vector Classifier", short: "Margins & slack", category: "classification",
    blurb: "C controls slack budget; ε regimes determine margin/misclass.",
    lever: "C", status: "ready", tags: ["svc", "svm", "margin"] },
  { slug: "missing-data",    title: "Missing Data",       short: "MCAR · MAR · MNAR", category: "extras",
    blurb: "Mechanisms and simple imputation strategies (Lec 30).",
    lever: "Mechanism / strategy", status: "ready", tags: ["imputation", "mcar", "mar", "mnar"] },
  { slug: "bootstrap",       title: "Bootstrap",          short: "Resample for SE", category: "extras",
    blurb: "Resample-with-replacement to estimate sampling variability.",
    lever: "B replicates", status: "ready", tags: ["bootstrap", "resampling"] },
  { slug: "box-cox",         title: "Box–Cox",            short: "Transform Y", category: "regression",
    blurb: "Power transformation chosen by likelihood profile on λ.",
    lever: "λ (transform)", status: "ready", tags: ["transformation"] },
];

export function topicBySlug(slug: string) {
  return TOPICS.find((t) => t.slug === slug);
}

export function topicsByCategory() {
  const out: Record<TopicCategory, Topic[]> = {
    foundations: [], regression: [], regularization: [], glm: [],
    nonlinear: [], classification: [], ensemble: [], extras: [],
  };
  TOPICS.forEach((t) => out[t.category].push(t));
  return out;
}
