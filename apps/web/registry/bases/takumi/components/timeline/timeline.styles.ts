import type { CSSProperties } from "react";

import type { PdfcnTheme } from "@/registry/types/pdf-themes";

/**
 * Creates all timeline styles derived from the active theme.
 * @param t - The resolved PdfcnTheme instance.
 */
export const createTimelineStyles = (t: PdfcnTheme) => {
  const { spacing, fontWeights, typography } = t.primitives;

  return {
    body: {
      color: t.colors.mutedForeground,
      fontFamily: t.typography.body.fontFamily,
      fontSize: `${typography.sm}pt`,
      lineHeight: t.typography.body.lineHeight,
      marginTop: `${spacing[1]}pt`,
    },
    container: {
      display: "flex",
      flexDirection: "column",
      marginBottom: `${t.spacing.componentGap}pt`,
      width: "100%",
    },
    content: {
      flex: 1,
      paddingBottom: `${spacing[4]}pt`,
      paddingLeft: `${spacing[3]}pt`,
    },
    contentLast: {
      paddingBottom: 0,
    },
    date: {
      color: t.colors.mutedForeground,
      fontFamily: t.typography.body.fontFamily,
      fontSize: `${typography.sm}pt`,
      lineHeight: t.typography.body.lineHeight,
      width: "80pt",
    },
    dot: {
      borderRadius: "4pt",
      height: "8pt",
      width: "8pt",
    },
    rail: {
      alignItems: "center",
      alignSelf: "stretch",
      paddingTop: `${spacing[1]}pt`,
      width: `${spacing[4]}pt`,
    },
    row: {
      alignItems: "flex-start",
      flexDirection: "row",
    },
    spine: {
      flex: 1,
      marginTop: `${spacing[1]}pt`,
      width: "2pt",
    },
    title: {
      color: t.colors.foreground,
      fontFamily: t.typography.body.fontFamily,
      fontSize: `${t.typography.body.fontSize}pt`,
      fontWeight: fontWeights.semibold,
      lineHeight: t.typography.body.lineHeight,
    },
  } satisfies Record<string, CSSProperties>;
};
