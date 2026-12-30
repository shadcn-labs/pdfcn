import type { DocumentProps, Style } from "@formepdf/react";
import { cloneElement, isValidElement } from "react";
import type { DependencyList, ReactElement, ReactNode } from "react";

import { professionalTheme } from "@/registry/themes/professional";

export type PdfcnTheme = typeof professionalTheme;

/**
 * Forme document options, such as `lang`, `pdfUa`, `pdfa` and `author`.
 * They override what the block sets on its own `<Document>`.
 */
export type PdfDocumentOptions = Omit<DocumentProps, "children">;

let serializedTheme = professionalTheme;

export interface PdfcnThemeProviderProps {
  theme?: PdfcnTheme;
  /** Only applies when the child is, or returns, the `<Document>` itself. */
  document?: PdfDocumentOptions;
  children: ReactNode;
}

type PdfStyleInput = Style | PdfStyleInput[] | false | null | undefined;

const mergeStyleInput = (target: Style, input: PdfStyleInput): void => {
  if (Array.isArray(input)) {
    for (const item of input) {
      mergeStyleInput(target, item);
    }
  } else if (input) {
    Object.assign(target, input);
  }
};

export const mergePdfStyles = (...inputs: PdfStyleInput[]): Style => {
  const merged: Style = {};
  for (const input of inputs) {
    mergeStyleInput(merged, input);
  }
  return merged;
};

const isDocumentElement = (
  node: ReactNode
): node is ReactElement<DocumentProps> =>
  isValidElement(node) &&
  typeof node.type === "function" &&
  (node.type as { __formeType?: string }).__formeType === "Document";

const applyDocumentOptions = (
  node: ReactNode,
  options: PdfDocumentOptions | undefined
): ReactNode =>
  options && isDocumentElement(node) ? cloneElement(node, options) : node;

const renderForSerializer = (
  children: ReactNode,
  theme: PdfcnTheme
): ReactNode => {
  serializedTheme = theme;

  if (
    !isValidElement(children) ||
    typeof children.type !== "function" ||
    isDocumentElement(children)
  ) {
    return children;
  }

  return (children.type as (props: unknown) => ReactNode)(children.props);
};

export const PdfcnThemeProvider = ({
  theme,
  document,
  children,
}: PdfcnThemeProviderProps) =>
  applyDocumentOptions(
    renderForSerializer(children, theme ?? professionalTheme),
    document
  );

export const usePdfcnTheme = (): PdfcnTheme => serializedTheme;

export const useSafeMemo = <T,>(factory: () => T, _deps: DependencyList): T =>
  factory();
