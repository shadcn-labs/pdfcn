import type { CSSProperties } from "react";

import type { PdfcnTheme } from "@/registry/types/pdf-themes";

/**
 * Creates all barcode styles derived from the active theme.
 * @param t - The resolved PdfcnTheme instance.
 */
export const createBarcodeStyles = (t: PdfcnTheme) =>
  ({
    caption: {
      color: t.colors.mutedForeground,
      fontFamily: t.typography.body.fontFamily,
      fontSize: `${t.primitives.typography.xs}pt`,
      marginTop: `${t.primitives.spacing[1]}pt`,
      textAlign: "center",
    },
    container: {
      alignItems: "center",
      marginBottom: `${t.spacing.componentGap}pt`,
    },
    placeholder: {
      alignItems: "center",
      borderColor: t.colors.border,
      borderRadius: `${t.primitives.borderRadius.sm}pt`,
      borderStyle: "dashed",
      borderWidth: "1pt",
      justifyContent: "center",
    },
    placeholderText: {
      color: t.colors.mutedForeground,
      fontFamily: t.typography.body.fontFamily,
      fontSize: `${t.primitives.typography.xs}pt`,
    },
  }) satisfies Record<string, CSSProperties>;
