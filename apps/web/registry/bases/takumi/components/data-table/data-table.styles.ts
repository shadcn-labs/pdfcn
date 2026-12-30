import type { CSSProperties } from "react";

import type { PdfcnTheme } from "@/registry/types/pdf-themes";

/**
 * Creates compact-mode cell and text styles for the DataTable component.
 * Used when `size="compact"` to render denser rows with smaller font sizes.
 * @param t - The resolved PdfcnTheme instance.
 */
export const createCompactStyles = (t: PdfcnTheme) => {
  const { spacing, fontWeights, lineHeights } = t.primitives;
  return {
    cell: {
      paddingBottom: `${spacing[0.5]}pt`,
      paddingLeft: `${spacing[2]}pt`,
      paddingRight: `${spacing[2]}pt`,
      paddingTop: `${spacing[0.5]}pt`,
    },
    footerText: {
      color: t.colors.foreground,
      fontFamily: t.typography.body.fontFamily,
      fontSize: `${t.primitives.typography.xs}pt`,
      fontWeight: fontWeights.semibold,
      lineHeight: lineHeights.normal,
    },
    headerText: {
      color: t.colors.foreground,
      fontFamily: t.typography.body.fontFamily,
      fontSize: `${t.primitives.typography.xs}pt`,
      fontWeight: fontWeights.semibold,
      lineHeight: lineHeights.normal,
    },
    text: {
      color: t.colors.foreground,
      fontFamily: t.typography.body.fontFamily,
      fontSize: `${t.primitives.typography.xs}pt`,
      lineHeight: lineHeights.normal,
    },
  } satisfies Record<string, CSSProperties>;
};

/**
 * Converts an arbitrary cell value to a display string.
 * Returns an empty string for null/undefined values.
 * @param value - The raw cell value to format.
 */
export const formatValue = (value: unknown): string => {
  if (value === null || value === undefined) {
    return "";
  }
  if (typeof value === "number") {
    return String(value);
  }
  return String(value);
};
