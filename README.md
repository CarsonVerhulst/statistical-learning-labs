# Statistical Learning Labs

An interactive companion for a statistical machine learning course. Each topic pairs a short explainer with a hands-on lab where you change parameters and watch the model respond in real time.

The point of the project was to learn the methods by building them. The estimators, the linear algebra, and the data generators are all written from scratch in TypeScript rather than pulled from a library, so the labs reflect what the math actually does.

## Topics

Seventeen topics, each with its own page and interactive lab:

- Linear regression
- Bias–variance tradeoff
- Model selection
- Ridge & Lasso
- PCA / PCR
- Splines
- Kernel smoothing & LOESS
- K-nearest neighbors
- Classification & regression trees
- Ensembles
- Support vector classifiers
- LDA / QDA
- Generalized linear models
- GLM goodness-of-fit
- Box–Cox transforms
- Bootstrap
- Missing data

## Built from scratch

The `lib/stats/` directory holds the numerical core, with no ML dependencies:

- `matrix.ts` — matrix operations (multiply, transpose, solve)
- `pca.ts` — PCA via closed-form 2×2 eigen and Jacobi eigendecomposition
- `models.ts` — regression and classification estimators
- `svm.ts` — support vector classifier
- `tree.ts` — recursive-partitioning decision trees
- `rng.ts` — seeded random number generation for reproducible datasets
- `datasets.ts` — synthetic data generators used across the labs

Plots are rendered with Plotly and math is typeset with KaTeX.

## Tech

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS, Zustand, Plotly, KaTeX.

## Run it locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To build for production:

```bash
npm run build
npm start
```
