import type { CSSProperties } from "react";

import type { PdfcnTheme } from "@/registry/types/pdf-themes";

export const createGraphStyles = (t: PdfcnTheme) =>
  ({
    chartWithRightLegend: {
      alignItems: "flex-start",
      display: "flex",
      flexDirection: "row",
    },
    container: {
      display: "flex",
      flexDirection: "column",
      marginBottom: `${t.spacing.componentGap}pt`,
    },
    legendColumn: {
      display: "flex",
      flexDirection: "column",
      gap: "8pt",
      marginLeft: "12pt",
      marginTop: "18pt",
      minWidth: "120pt",
    },
    legendItem: {
      alignItems: "center",
      display: "flex",
      flexDirection: "row",
      gap: "4pt",
    },
    legendRow: {
      display: "flex",
      flexDirection: "row",
      flexWrap: "wrap",
      gap: "12pt",
      marginTop: "6pt",
    },
    legendText: {
      color: t.colors.mutedForeground,
      fontFamily: t.typography.body.fontFamily,
      fontSize: `${t.primitives.typography.xs}pt`,
    },
    subtitle: {
      color: t.colors.mutedForeground,
      fontFamily: t.typography.body.fontFamily,
      fontSize: `${t.primitives.typography.xs}pt`,
      marginBottom: "6pt",
    },
    title: {
      color: t.colors.foreground,
      fontFamily: t.typography.heading.fontFamily,
      fontSize: `${t.primitives.typography.base}pt`,
      fontWeight: t.primitives.fontWeights.semibold,
      marginBottom: "2pt",
    },
  }) satisfies Record<string, CSSProperties>;
