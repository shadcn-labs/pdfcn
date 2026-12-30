import type { CSSProperties } from "react";

import type { PdfcnTheme } from "@/registry/types/pdf-themes";

/**
 * Creates all addresses styles derived from the active theme.
 * @param t - The resolved PdfcnTheme instance.
 */
export const createAddressesStyles = (t: PdfcnTheme) => {
  const { spacing, fontWeights, typography } = t.primitives;

  return {
    addressText: {
      // No flex here — Text nodes with flex shorthand get flexBasis:0, which causes
      // Yoga to under-measure multi-line text height. flex lives on the column View.
      color: t.colors.foreground,
      fontFamily: t.typography.body.fontFamily,
      fontSize: `${t.typography.body.fontSize}pt`,
      lineHeight: t.typography.body.lineHeight,
    },
    column: {
      display: "flex",
      flex: 1,
      flexDirection: "column",
    },
    columnGap: {
      width: `${spacing[8]}pt`,
    },
    container: {
      display: "flex",
      flexDirection: "row",
      marginBottom: `${t.spacing.componentGap}pt`,
      width: "100%",
    },
    label: {
      color: t.colors.primary,
      fontFamily: t.typography.body.fontFamily,
      fontSize: `${typography.xs}pt`,
      fontWeight: fontWeights.semibold,
      letterSpacing: "1pt",
      marginBottom: `${spacing[1]}pt`,
    },
  } satisfies Record<string, CSSProperties>;
};
