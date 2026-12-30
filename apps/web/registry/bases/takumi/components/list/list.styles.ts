import type { CSSProperties } from "react";

import type { PdfcnTheme } from "@/registry/types/pdf-themes";

/**
 * Creates all list styles derived from the active theme.
 * @param t - The resolved PdfcnTheme instance.
 */
export const createListStyles = (t: PdfcnTheme) => {
  const { borderRadius, spacing, fontWeights, typography } = t.primitives;

  return {
    checkBox: {
      alignItems: "center",
      backgroundColor: t.colors.background,
      borderColor: t.colors.border,
      borderRadius: "3pt",
      borderStyle: "solid",
      borderWidth: "1.5pt",
      height: `${spacing[4]}pt`,
      justifyContent: "center",
      marginRight: `${spacing[2]}pt`,
      width: `${spacing[4]}pt`,
    },
    checkBoxChecked: {
      backgroundColor: t.colors.success,
      borderColor: t.colors.success,
    },
    childrenContainer: {
      display: "flex",
      flexDirection: "column",
      marginLeft: `${spacing[5]}pt`,
      marginTop: `${spacing[1]}pt`,
    },
    container: {
      display: "flex",
      flexDirection: "column",
      marginBottom: `${t.spacing.componentGap}pt`,
      width: "100%",
    },
    descriptiveAccent: {
      backgroundColor: t.colors.primary,
      borderRadius: `${borderRadius.sm}pt`,
      marginRight: `${spacing[3]}pt`,
      minHeight: `${spacing[4]}pt`,
      width: "3pt",
    },
    descriptiveContent: {
      flex: 1,
    },
    descriptiveDesc: {
      color: t.colors.mutedForeground,
      fontFamily: t.typography.body.fontFamily,
      fontSize: `${typography.sm}pt`,
      lineHeight: t.typography.body.lineHeight,
      marginTop: "1pt",
    },
    descriptiveTitle: {
      color: t.colors.foreground,
      fontFamily: t.typography.body.fontFamily,
      fontSize: `${t.typography.body.fontSize}pt`,
      fontWeight: fontWeights.semibold,
      lineHeight: t.typography.body.lineHeight,
    },
    iconBox: {
      alignItems: "center",
      backgroundColor: t.colors.primary,
      borderRadius: `${borderRadius.md}pt`,
      height: `${spacing[5]}pt`,
      justifyContent: "center",
      marginRight: `${spacing[2]}pt`,
      width: `${spacing[5]}pt`,
    },
    iconMark: {
      color: t.colors.primaryForeground,
      fontFamily: t.typography.body.fontFamily,
      fontSize: "9pt",
      fontWeight: fontWeights.bold,
    },
    itemRow: {
      alignItems: "flex-start",
      flexDirection: "row",
    },
    itemRowCenter: {
      alignItems: "center",
      flexDirection: "row",
    },
    itemRowGapMd: { marginBottom: `${spacing[3]}pt` },
    itemRowGapSm: { marginBottom: `${spacing[2]}pt` },
    itemRowGapXs: { marginBottom: `${spacing[1]}pt` },
    itemText: {
      // No flex here — Text nodes with flex shorthand get flexBasis:0, which causes
      // Yoga to under-measure multi-line text height → overlapping rows.
      // flex:1 must live on the wrapping View, not on the Text itself.
      color: t.colors.foreground,
      fontFamily: t.typography.body.fontFamily,
      fontSize: `${t.typography.body.fontSize}pt`,
      lineHeight: t.typography.body.lineHeight,
    },
    itemTextBold: {
      fontWeight: fontWeights.semibold,
    },
    itemTextSub: {
      // Same: no flex — see itemText comment.
      color: t.colors.mutedForeground,
      fontFamily: t.typography.body.fontFamily,
      fontSize: `${t.typography.body.fontSize - 0.5}pt`,
      lineHeight: t.typography.body.lineHeight,
    },
    itemTextWrap: {
      // Companion to itemText / itemTextSub. Apply this to the View that wraps
      // the Text so flex expansion happens at the View level, not the Text level.
      flex: 1,
    },
    markerBulletDot: {
      backgroundColor: t.colors.primary,
      borderRadius: "3pt",
      height: "5pt",
      width: "5pt",
    },
    markerBulletSubDot: {
      backgroundColor: "transparent",
      borderColor: t.colors.mutedForeground,
      borderRadius: "2pt",
      borderStyle: "solid",
      borderWidth: "1pt",
      height: "4pt",
      width: "4pt",
    },
    markerBulletSubWrap: {
      alignItems: "center",
      justifyContent: "flex-start",
      marginTop: `${spacing[1]}pt`,
      width: `${spacing[4]}pt`,
    },
    markerBulletWrap: {
      alignItems: "center",
      justifyContent: "flex-start",
      marginTop: `${spacing[1]}pt`,
      width: `${spacing[4]}pt`,
    },
    markerNumberBadge: {
      alignItems: "center",
      backgroundColor: t.colors.primary,
      borderRadius: `${spacing[5]}pt`,
      height: `${spacing[5]}pt`,
      justifyContent: "center",
      marginRight: `${spacing[2]}pt`,
      width: `${spacing[5]}pt`,
    },
    markerNumberText: {
      color: t.colors.primaryForeground,
      fontFamily: t.typography.body.fontFamily,
      fontSize: `${typography.xs}pt`,
      fontWeight: fontWeights.bold,
    },
  } satisfies Record<string, CSSProperties>;
};
