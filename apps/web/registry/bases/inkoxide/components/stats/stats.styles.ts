import { StyleSheet } from "@/registry/bases/inkoxide/lib/pdf-primitives";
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
  };

  return StyleSheet.create({
    container: {
      display: "flex",
      flexDirection: "column",
      marginBottom: t.spacing.componentGap,
      width: "100%",
    },
    label: {
      color: t.colors.mutedForeground,
      fontFamily: t.typography.body.fontFamily,
      fontSize: 8,
      fontWeight: fontWeights.semibold,
      letterSpacing: 0.8,
      lineHeight: lineHeights.tight,
      marginBottom: spacing[1],
      textTransform: "uppercase",
    },
    note: {
      fontFamily: t.typography.body.fontFamily,
      fontSize: 9,
      lineHeight: lineHeights.normal,
      marginTop: spacing[1],
    },
    row: {
      flexDirection: "row",
      gap: spacing[2],
    },
    rowGap: {
      marginBottom: spacing[2],
    },
    spacer: {
      // Keeps a short last row aligned to the same tile width as full rows.
      flexBasis: 0,
      flexGrow: 1,
      minWidth: 0,
      // A tile is never narrower than its padding, so the spacer has it too.
      paddingHorizontal: spacing[3],
    },
    tile: {
      backgroundColor: t.colors.muted,
      borderRadius: borderRadius.md,
      // A zero basis splits the row evenly regardless of content length, and
      // minWidth: 0 stops a long unbroken value from widening its tile.
      flexBasis: 0,
      flexGrow: 1,
      minWidth: 0,
      padding: spacing[3],
    },
    valueLg: { ...valueBase, fontSize: typography.xl },
    valueMd: { ...valueBase, fontSize: typography.lg },
    valueSm: { ...valueBase, fontSize: typography.base },
  });
};
