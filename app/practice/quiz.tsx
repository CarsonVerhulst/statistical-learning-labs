"use client";
import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, XCircle, RotateCcw, ArrowRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface Q {
  id: number;
  text: string;
  answer: boolean;
  why: string;
  topic: string;
  topicSlug: string;
}

const QUESTIONS: Q[] = [
  {
    id: 1,
    text: "Suppose a dataset has p predictors. In best subset selection, for each model size k = 0,1,…,p we retain the best k-variable model, then choose the final model among these p+1 retained models using cross-validated MSE, adjusted R², AIC, BIC, or Cp.",
    answer: true,
    why: "Correct procedure. Note: never use raw RSS or R² for this final choice — both monotonically favor larger models.",
    topic: "Model selection",
    topicSlug: "model-selection",
  },
  {
    id: 2,
    text: "Forward stepwise selection is an algorithm that solves the exact best subset selection problem, but does so much more efficiently than enumerating all 2ᵖ models.",
    answer: false,
    why: "Forward stepwise is a greedy approximation, not exact. Once a predictor is added it can't be removed, so the size-k forward model must contain the size-(k−1) model. Best subset has no such restriction.",
    topic: "Model selection",
    topicSlug: "model-selection",
  },
  {
    id: 3,
    text: "OLS regression and GLMs are invariant to rescaling of predictors, so standardization is not necessary.",
    answer: false,
    why: "OLS predictions are invariant to rescaling, but ridge/lasso/PCA are NOT — penalties are scale-dependent. Always standardize before regularized methods or PCA.",
    topic: "Ridge & Lasso",
    topicSlug: "ridge-lasso",
  },
  {
    id: 4,
    text: "The Bayes classifier achieves the lowest possible test error rate among all classifiers.",
    answer: true,
    why: "By definition the Bayes classifier (assigning argmax P(Y=k|X=x)) attains the irreducible Bayes error rate. It's a theoretical benchmark, not directly attainable in practice.",
    topic: "KNN & Bayes",
    topicSlug: "knn",
  },
  {
    id: 5,
    text: "In the support vector classifier, any observation with εᵢ > 0 is misclassified.",
    answer: false,
    why: "ε > 0 means margin violation. Misclassification requires ε > 1 (wrong side of the hyperplane). For 0 < ε ≤ 1 the point is inside the margin but classified correctly.",
    topic: "SVC",
    topicSlug: "svc",
  },
  {
    id: 6,
    text: "In the lecture's formulation of the support vector classifier, increasing C lowers bias and increases variance.",
    answer: false,
    why: "Opposite. ISLR convention: C = slack budget. C ↑ ⇒ more slack ⇒ wider margin ⇒ BIAS UP, variance down. (e1071's `cost` is the opposite parameterization — easy to get backwards.)",
    topic: "SVC",
    topicSlug: "svc",
  },
  {
    id: 7,
    text: "If m = p in a random forest, the method reduces to bagging.",
    answer: true,
    why: "RF = bagging + at each split try a random subset of m predictors. With m = p, every predictor is always available, which IS bagging.",
    topic: "Trees & Ensembles",
    topicSlug: "ensembles",
  },
  {
    id: 8,
    text: "In a goodness-of-fit test for a fitted logistic regression model, a large p-value for the residual deviance is evidence that the model fits poorly.",
    answer: false,
    why: "Direction trap. H₀: model is adequate. Large p-value ⇒ FAIL to reject ⇒ model fits well. Small p-value ⇒ poor fit.",
    topic: "GLM Goodness of Fit",
    topicSlug: "glm-gof",
  },
  {
    id: 9,
    text: "Multinomial logistic regression is for nominal responses with K>2 unordered categories; proportional-odds logistic regression is designed for ordered categories with a common-slope cumulative-logit structure.",
    answer: true,
    why: "Multinomial: K−1 logits vs. baseline, each class has its own slope vector. Proportional odds: cumulative logits with a common slope β, only intercepts differ — effect of Xⱼ is the same regardless of cutpoint.",
    topic: "GLMs",
    topicSlug: "glm",
  },
  {
    id: 10,
    text: "In K-fold CV, after fitting the K fold-specific models, the final predictive model used for future data is usually the single fold-specific model with the smallest validation error, rather than a model refit on the full training data.",
    answer: false,
    why: "Refit on the FULL training data after CV picks the tuning parameter λ*. The fold-specific models are scaffolding to choose λ — you don't keep one of them.",
    topic: "Bias–Variance & CV",
    topicSlug: "bias-variance",
  },
];

const STORAGE_KEY = "stat4052-quiz";

export function Quiz() {
  const [answers, setAnswers] = useState<Record<number, boolean | null>>({});
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const data = JSON.parse(raw);
        setAnswers(data.answers ?? {});
        setRevealed(data.revealed ?? {});
      }
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ answers, revealed }));
    } catch {}
  }, [answers, revealed]);

  function pick(q: Q, choice: boolean) {
    setAnswers((s) => ({ ...s, [q.id]: choice }));
    setRevealed((s) => ({ ...s, [q.id]: true }));
  }

  function reset() {
    setAnswers({});
    setRevealed({});
  }

  const score = QUESTIONS.reduce(
    (s, q) => (revealed[q.id] && answers[q.id] === q.answer ? s + 1 : s),
    0
  );
  const attempted = Object.values(revealed).filter(Boolean).length;

  return (
    <div className="space-y-4">
      <Card className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="text-2xl font-bold tabular-nums">{score}<span className="text-muted-foreground text-base">/{QUESTIONS.length}</span></div>
          <div className="text-xs text-muted-foreground">
            {attempted ? `${attempted} attempted` : "Not started"}
          </div>
        </div>
        <Button variant="ghost" size="sm" onClick={reset} className="text-xs">
          <RotateCcw className="h-3 w-3" /> Reset
        </Button>
      </Card>

      {QUESTIONS.map((q) => {
        const choice = answers[q.id];
        const isRevealed = revealed[q.id];
        const correct = choice === q.answer;

        return (
          <Card key={q.id} className={cn("p-5 transition-colors", isRevealed && (correct ? "border-success/40" : "border-danger/40"))}>
            <div className="flex items-start gap-3">
              <div className="text-xs font-mono text-muted-foreground w-6 pt-0.5">Q{q.id}</div>
              <div className="flex-1 space-y-3">
                <p className="text-sm leading-relaxed">{q.text}</p>

                <div className="flex gap-2">
                  <Button
                    variant={isRevealed ? (q.answer === true ? "brand" : choice === true ? "destructive" : "outline") : "outline"}
                    size="sm"
                    onClick={() => pick(q, true)}
                    disabled={isRevealed}
                    className="w-20"
                  >
                    True
                  </Button>
                  <Button
                    variant={isRevealed ? (q.answer === false ? "brand" : choice === false ? "destructive" : "outline") : "outline"}
                    size="sm"
                    onClick={() => pick(q, false)}
                    disabled={isRevealed}
                    className="w-20"
                  >
                    False
                  </Button>
                  {isRevealed && (
                    <div className={cn("flex items-center gap-1.5 text-xs font-medium ml-2", correct ? "text-success" : "text-danger")}>
                      {correct ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                      {correct ? "Correct" : `Answer: ${q.answer ? "True" : "False"}`}
                    </div>
                  )}
                </div>

                {isRevealed && (
                  <div className="rounded-md bg-muted/40 border border-border p-3 text-xs leading-relaxed space-y-2 animate-fade-in">
                    <p>{q.why}</p>
                    <Link
                      href={`/topics/${q.topicSlug}`}
                      className="inline-flex items-center gap-1 text-brand hover:underline font-medium"
                    >
                      Open {q.topic} <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                )}
              </div>
              <Badge variant="outline" className="text-[10px] shrink-0 hidden sm:flex">{q.topic}</Badge>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
