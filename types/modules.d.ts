declare module "react-katex" {
  import { ComponentType } from "react";
  interface KatexProps {
    math: string;
    errorColor?: string;
    renderError?: (error: Error) => React.ReactNode;
    settings?: Record<string, unknown>;
  }
  export const InlineMath: ComponentType<KatexProps>;
  export const BlockMath: ComponentType<KatexProps>;
}

declare module "plotly.js-dist-min" {
  // Re-export the types from plotly.js
  import type * as Plotly from "plotly.js";
  export = Plotly;
}
