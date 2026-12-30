import type { CSSProperties } from "react";

import type { PdfcnTheme } from "@/registry/types/pdf-themes";

/**
 * Creates all progress styles derived from the active theme.
 * @param t - The resolved PdfcnTheme instance.
 */
export const createProgressStyles = (t: PdfcnTheme) => {
  const { borderRadius, spacing, fontWeights, typography } = t.primitives;

  return {
    container: {
      display: "flex",
      flexDirection: "column",
      gap: `${spacing[3]}pt`,
      marginBottom: `${t.spacing.componentGap}pt`,
      width: "100%",
    },
    fill: {
      borderRadius: `${borderRadius.full}pt`,
      height: `${spacing[2]}pt`,
    },
    item: {
      display: "flex",
      flexDirection: "column",
      gap: `${spacing[1]}pt`,
    },
    label: {
      color: t.colors.foreground,
      flex: 1,
      fontFamily: t.typography.body.fontFamily,
      fontSize: `${typography.sm}pt`,
      fontWeight: fontWeights.medium,
    },
    labelRow: {
      alignItems: "center",
      display: "flex",
      flexDirection: "row",
    },
    track: {
      backgroundColor: t.colors.muted,
      borderRadius: `${borderRadius.full}pt`,
      height: `${spacing[2]}pt`,
      width: "100%",
    },
    value: {
      color: t.colors.mutedForeground,
      fontFamily: t.typography.body.fontFamily,
      fontSize: `${typography.sm}pt`,
      marginLeft: `${spacing[3]}pt`,
    },
  } satisfies Record<string, CSSProperties>;
};
