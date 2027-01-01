import { PageBreak as InkoxidePageBreak } from "@inkoxide/react";

import type { PDFComponentProps } from "@/registry/types/pdf-components";

export interface PageBreakProps extends Omit<PDFComponentProps, "children"> {
  children?: never;
}

export const PageBreak = (_props: PageBreakProps) => <InkoxidePageBreak />;
