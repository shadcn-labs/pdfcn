import type { CSSProperties } from "react";

import type { PdfcnTheme } from "@/registry/types/pdf-themes";

/**
 * Creates all table styles derived from the active theme.
 * @param t - The resolved PdfcnTheme instance.
 */
export const createTableStyles = (t: PdfcnTheme) => {
  const { spacing, borderRadius, fontWeights, typography } = t.primitives;
  const borderColor = t.colors.border;

  const hairline = 0.5;
  const rule = 1;
  const thick = 1.5;

  const cellPadV = spacing[2] - 2;
  const cellPadH = spacing[2] + 2;
  // eslint-disable-next-line prefer-destructuring
  const cellPadVCompact = spacing[0.5];
  // eslint-disable-next-line prefer-destructuring
  const cellPadHCompact = spacing[2];

  const rowDivider = {
    borderBottomColor: borderColor,
    borderBottomStyle: "solid" as const,
    borderBottomWidth: `${hairline}pt`,
  };

  return {
    cell: {
      flex: 1,
      justifyContent: "center",
      paddingBottom: `${cellPadV}pt`,
      paddingLeft: `${cellPadH}pt`,
      paddingRight: `${cellPadH}pt`,
      paddingTop: `${cellPadV}pt`,
    },

    cellBordered: {
      paddingBottom: `${cellPadV}pt`,
      paddingLeft: `${cellPadH}pt`,
      paddingRight: `${cellPadH}pt`,
      paddingTop: `${cellPadV}pt`,
    },

    cellBorderedBorder: {
      borderRightColor: borderColor,
      borderRightStyle: "solid",
      borderRightWidth: `${hairline}pt`,
    },

    cellCompact: {
      paddingBottom: `${cellPadVCompact}pt`,
      paddingLeft: `${cellPadHCompact}pt`,
      paddingRight: `${cellPadHCompact}pt`,
      paddingTop: `${cellPadVCompact}pt`,
    },

    cellFixed: {
      flexGrow: 0,
      flexShrink: 0,
      justifyContent: "center",
      paddingBottom: `${cellPadV}pt`,
      paddingLeft: `${cellPadH}pt`,
      paddingRight: `${cellPadH}pt`,
      paddingTop: `${cellPadV}pt`,
    },

    cellGridBorder: {
      borderRightColor: borderColor,
      borderRightStyle: "solid",
      borderRightWidth: `${hairline}pt`,
    },

    cellMinimal: {
      paddingBottom: `${spacing[1] + 1}pt`,
      paddingLeft: `${spacing[2] - 2}pt`,
      paddingRight: `${spacing[2] - 2}pt`,
      paddingTop: `${spacing[1] + 1}pt`,
    },

    cellPrimaryHeader: {
      paddingBottom: `${cellPadV}pt`,
      paddingLeft: `${cellPadH}pt`,
      paddingRight: `${cellPadH}pt`,
      paddingTop: `${cellPadV}pt`,
    },

    cellStriped: {
      paddingBottom: `${cellPadV}pt`,
      paddingLeft: `${cellPadH}pt`,
      paddingRight: `${cellPadH}pt`,
      paddingTop: `${cellPadV}pt`,
    },

    cellText: {
      color: t.colors.foreground,
      fontFamily: t.typography.body.fontFamily,
      fontSize: `${t.typography.body.fontSize}pt`,
      lineHeight: 1.2,
    },
    cellTextCompact: {
      color: t.colors.foreground,
      fontFamily: t.typography.body.fontFamily,
      fontSize: `${typography.xs}pt`,
      lineHeight: 1.2,
    },
    cellTextFooter: {
      color: t.colors.foreground,
      fontFamily: t.typography.body.fontFamily,
      fontSize: `${t.typography.body.fontSize}pt`,
      fontWeight: fontWeights.semibold,
      lineHeight: 1.2,
    },
    cellTextHeaderBordered: {
      color: t.colors.foreground,
      fontFamily: t.typography.body.fontFamily,
      fontSize: `${t.typography.body.fontSize}pt`,
      fontWeight: fontWeights.bold,
      lineHeight: 1.2,
    },
    cellTextHeaderCompact: {
      color: t.colors.foreground,
      fontFamily: t.typography.body.fontFamily,
      fontSize: `${typography.xs}pt`,
      fontWeight: fontWeights.semibold,
      letterSpacing: "0.6pt",
      lineHeight: 1.2,
      textTransform: "uppercase",
    },
    cellTextHeaderGrid: {
      color: t.colors.foreground,
      fontFamily: t.typography.body.fontFamily,
      fontSize: `${t.typography.body.fontSize}pt`,
      fontWeight: fontWeights.semibold,
      lineHeight: 1.2,
    },
    cellTextHeaderLine: {
      color: t.colors.foreground,
      fontFamily: t.typography.body.fontFamily,
      fontSize: `${t.typography.body.fontSize}pt`,
      fontWeight: fontWeights.semibold,
      lineHeight: 1.2,
    },

    cellTextHeaderMinimal: {
      color: t.colors.mutedForeground,
      fontFamily: t.typography.body.fontFamily,
      fontSize: `${t.typography.body.fontSize}pt`,
      fontWeight: fontWeights.medium,
      lineHeight: 1.2,
    },
    cellTextHeaderPrimaryHeader: {
      color: t.colors.primaryForeground,
      fontFamily: t.typography.body.fontFamily,
      fontSize: `${typography.xs}pt`,
      fontWeight: fontWeights.semibold,
      letterSpacing: "0.6pt",
      lineHeight: 1.2,
      textTransform: "uppercase",
    },
    cellTextHeaderStriped: {
      color: t.colors.foreground,
      fontFamily: t.typography.body.fontFamily,
      fontSize: `${t.typography.body.fontSize}pt`,
      fontWeight: fontWeights.semibold,
      lineHeight: 1.2,
    },
    row: {
      display: "flex",
      flexDirection: "row",
    },
    rowBordered: rowDivider,
    rowCompact: rowDivider,
    rowFooter: {
      borderTopColor: borderColor,
      borderTopStyle: "solid",
      borderTopWidth: `${rule}pt`,
    },

    rowFooterStriped: {
      backgroundColor: t.colors.muted,
      borderTopColor: borderColor,
      borderTopStyle: "solid",
      borderTopWidth: `${rule}pt`,
    },
    rowGrid: rowDivider,

    rowHeaderBordered: {
      backgroundColor: t.colors.muted,
      borderBottomColor: borderColor,
      borderBottomStyle: "solid",
      borderBottomWidth: `${hairline}pt`,
    },

    rowHeaderCompact: {
      backgroundColor: t.colors.muted,
      borderBottomColor: borderColor,
      borderBottomStyle: "solid",
      borderBottomWidth: `${rule}pt`,
    },
    rowHeaderGrid: {
      backgroundColor: t.colors.muted,
      borderBottomColor: borderColor,
      borderBottomStyle: "solid",
      borderBottomWidth: `${rule}pt`,
    },

    rowHeaderLine: {
      borderBottomColor: borderColor,
      borderBottomStyle: "solid",
      borderBottomWidth: `${rule}pt`,
    },
    rowHeaderMinimal: {
      borderBottomColor: borderColor,
      borderBottomStyle: "solid",
      borderBottomWidth: `${rule}pt`,
    },
    rowHeaderPrimaryHeader: {
      backgroundColor: t.colors.primary,
    },
    rowHeaderStriped: {
      backgroundColor: t.colors.muted,
      borderBottomColor: borderColor,
      borderBottomStyle: "solid",
      borderBottomWidth: `${rule}pt`,
    },
    rowLine: rowDivider,

    rowMinimal: rowDivider,
    rowPrimaryHeader: rowDivider,

    rowStripe: {
      backgroundColor: t.colors.muted,
    },

    rowStriped: {},
    table: {
      display: "flex",
      flexDirection: "column",
      marginBottom: `${t.spacing.componentGap}pt`,
      width: "100%",
    },
    tableBordered: {
      borderBottomLeftRadius: `${borderRadius.sm}pt`,
      borderBottomRightRadius: `${borderRadius.sm}pt`,
      borderColor,
      borderStyle: "solid",
      borderTopLeftRadius: `${borderRadius.sm}pt`,
      borderTopRightRadius: `${borderRadius.sm}pt`,
      borderWidth: `${rule}pt`,
      overflow: "hidden" as const,
    },
    tableCompact: {
      borderBottomColor: borderColor,
      borderBottomStyle: "solid",
      borderBottomWidth: `${hairline}pt`,
    },
    tableGrid: {
      borderBottomLeftRadius: `${borderRadius.md}pt`,
      borderBottomRightRadius: `${borderRadius.md}pt`,
      borderColor,
      borderStyle: "solid",
      borderTopLeftRadius: `${borderRadius.md}pt`,
      borderTopRightRadius: `${borderRadius.md}pt`,
      borderWidth: `${thick}pt`,
      overflow: "hidden" as const,
    },
    tableLine: {
      borderBottomColor: borderColor,
      borderBottomStyle: "solid",
      borderBottomWidth: `${hairline}pt`,
    },
    tableMinimal: {
      paddingBottom: `${spacing[2]}pt`,
      paddingTop: `${spacing[2]}pt`,
    },

    tablePrimaryHeader: {
      borderBottomColor: borderColor,
      borderBottomStyle: "solid",
      borderBottomWidth: `${hairline}pt`,
    },

    tableStriped: {
      borderBottomColor: borderColor,
      borderBottomStyle: "solid",
      borderBottomWidth: `${hairline}pt`,
      borderTopColor: borderColor,
      borderTopStyle: "solid",
      borderTopWidth: `${hairline}pt`,
    },
  } satisfies Record<string, CSSProperties>;
};
