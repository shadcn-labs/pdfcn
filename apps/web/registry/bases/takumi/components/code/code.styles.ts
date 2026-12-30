import type { CSSProperties } from "react";

import type { PdfcnTheme } from "@/registry/types/pdf-themes";

/**
 * Creates all code-block styles derived from the active theme.
 * @param t - The resolved PdfcnTheme instance.
 */
export const createCodeStyles = (t: PdfcnTheme) => {
  const { spacing, borderRadius, typography } = t.primitives;
  return {
    code: {
      color: t.colors.foreground,
      // Takumi has no built-in mono font: these match fonts the caller registers.
      fontFamily: "Courier, 'JetBrains Mono', 'Source Code Pro', monospace",
      fontSize: `${typography.xs}pt`,
      lineHeight: 1.45,
      overflowWrap: "anywhere",
      whiteSpace: "pre-wrap",
    },
    container: {
      backgroundColor: t.colors.muted,
      borderColor: t.colors.border,
      borderRadius: `${borderRadius.sm}pt`,
      borderStyle: "solid",
      borderWidth: "0.5pt",
      marginBottom: `${t.spacing.componentGap}pt`,
      padding: `${spacing[3]}pt`,
    },
    ellipsis: { color: t.colors.mutedForeground },
    title: {
      borderBottomColor: t.colors.border,
      borderBottomStyle: "solid",
      borderBottomWidth: "0.5pt",
      color: t.colors.mutedForeground,
      fontFamily: t.typography.body.fontFamily,
      fontSize: `${typography.xs}pt`,
      letterSpacing: "0.5pt",
      marginBottom: `${spacing[2]}pt`,
      paddingBottom: `${spacing[1]}pt`,
    },
    tokenComment: { color: t.colors.mutedForeground },
    tokenKeyword: { color: t.colors.accent },
    tokenNumber: { color: t.colors.warning },
    tokenString: { color: t.colors.success },
  } satisfies Record<string, CSSProperties>;
};
