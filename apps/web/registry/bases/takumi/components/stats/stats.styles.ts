import type { CSSProperties } from "react";

import type { PdfcnTheme } from "@/registry/types/pdf-themes";

/**
 * Creates all stats styles derived from the active theme.
 * @param t - The resolved PdfcnTheme instance.
 */
export const createStatsStyles = (t: PdfcnTheme) => {
  const { borderRadius, spacing, fontWeights, lineHeights, typography } =
    t.primitives;
  const valueBase = {
    color: t.colors.foreground,
    fontFamily: t.typography.heading.fontFamily,
    fontWeight: fontWeights.semibold,
    lineHeight: lineHeights.tight,
    // Lets long values without spaces break inside the tile instead of
    // pushing past its edge.
    overflowWrap: "anywhere",
  } satisfies CSSProperties;

  return {
    container: {
      display: "flex",
      flexDirection: "column",
      marginBottom: `${t.spacing.componentGap}pt`,
      width: "100%",
    },
    label: {
      color: t.colors.mutedForeground,
      fontFamily: t.typography.body.fontFamily,
      fontSize: "8pt",
      fontWeight: fontWeights.semibold,
      letterSpacing: "0.8pt",
      lineHeight: lineHeights.tight,
      marginBottom: `${spacing[1]}pt`,
      overflowWrap: "anywhere",
      textTransform: "uppercase",
    },
    note: {
      fontFamily: t.typography.body.fontFamily,
      fontSize: "9pt",
      lineHeight: lineHeights.normal,
      marginTop: `${spacing[1]}pt`,
      overflowWrap: "anywhere",
    },
    row: {
      flexDirection: "row",
      gap: `${spacing[2]}pt`,
    },
    rowGap: {
      marginBottom: `${spacing[2]}pt`,
    },
    spacer: {
      // Keeps a short last row aligned to the same tile width as full rows.
      flexBasis: 0,
      flexGrow: 1,
      minWidth: 0,
    },
    tile: {
      backgroundColor: t.colors.muted,
      borderRadius: `${borderRadius.md}pt`,
      // A zero basis splits the row evenly regardless of content length, and
      // minWidth: 0 keeps long unbroken values from widening their tile much.
      flexBasis: 0,
      flexGrow: 1,
      minWidth: 0,
      padding: `${spacing[3]}pt`,
    },
    valueLg: { ...valueBase, fontSize: `${typography.xl}pt` },
    valueMd: { ...valueBase, fontSize: `${typography.lg}pt` },
    valueSm: { ...valueBase, fontSize: `${typography.base}pt` },
  } satisfies Record<string, CSSProperties>;
};
