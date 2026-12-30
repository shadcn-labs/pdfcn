import type { CSSProperties } from "react";

import type { PdfcnTheme } from "@/registry/types/pdf-themes";

/**
 * Creates all title styles derived from the active theme.
 * @param t - The resolved PdfcnTheme instance.
 */
export const createTitleStyles = (t: PdfcnTheme) => {
  const { heading, body } = t.typography;
  const { spacing, fontWeights, letterSpacing, lineHeights, typography } =
    t.primitives;
  const c = t.colors;

  return {
    container: {
      display: "flex",
      flexDirection: "column",
    },
    eyebrow: {
      color: c.mutedForeground,
      fontFamily: body.fontFamily,
      fontSize: `${typography.xs}pt`,
      fontWeight: fontWeights.semibold,
      letterSpacing: `${letterSpacing.wider * 20}pt`,
      lineHeight: lineHeights.normal,
      marginBottom: `${spacing[2]}pt`,
      textTransform: "uppercase",
    },
    subtitle: {
      color: c.mutedForeground,
      fontFamily: body.fontFamily,
      fontSize: `${typography.base}pt`,
      lineHeight: lineHeights.normal,
      marginTop: `${spacing[3]}pt`,
    },
    title: {
      color: c.foreground,
      fontFamily: heading.fontFamily,
      // Hero scale: one step above the theme's h1.
      fontSize: `${Math.round(heading.fontSize.h1 * 1.25)}pt`,
      fontWeight: fontWeights.bold,
      letterSpacing: `${letterSpacing.tight * 20}pt`,
      lineHeight: lineHeights.tight,
    },
  } satisfies Record<string, CSSProperties>;
};
