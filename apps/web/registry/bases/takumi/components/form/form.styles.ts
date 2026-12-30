import type { CSSProperties } from "react";

import type { PdfcnTheme } from "@/registry/types/pdf-themes";

import type { PdfFormVariant } from "./form.types";

/** Style factory for fillable form layouts, derived from the active theme. */
export const createFormStyles = (
  t: PdfcnTheme,
  variant: PdfFormVariant = "underline"
) => {
  const { spacing, borderRadius, fontWeights, typography } = t.primitives;
  const borderColor = t.colors.border;
  // lighter than spacing[0.5]=2pt — more refined
  const hairline = 0.75;
  // group title rule
  const rule = 1;

  const fieldAreaByVariant: Record<PdfFormVariant, object> = {
    box: {
      borderColor,
      borderRadius: `${borderRadius.sm}pt`,
      borderStyle: "solid",
      borderWidth: `${hairline}pt`,
    },
    ghost: {
      backgroundColor: t.colors.muted,
      borderRadius: `${borderRadius.sm}pt`,
    },
    outlined: {
      borderColor: t.colors.foreground,
      borderRadius: `${borderRadius.md}pt`,
      borderStyle: "solid",
      borderWidth: `${hairline}pt`,
    },
    underline: {
      borderBottomColor: borderColor,
      borderBottomStyle: "solid",
      borderBottomWidth: "1pt",
    },
  };

  const hasPadding =
    variant === "box" || variant === "outlined" || variant === "ghost";

  return {
    column: {
      flex: 1,
    },

    columnsRow: {
      flexDirection: "row",
      gap: `${spacing[4]}pt`,
    },
    fieldAbove: {
      marginBottom: `${spacing[3]}pt`,
      width: "100%",
    },
    fieldArea: {
      width: "100%" as const,
      ...fieldAreaByVariant[variant],
    },

    fieldLeft: {
      alignItems: "flex-end",
      flexDirection: "row",
      gap: `${spacing[2]}pt`,
      marginBottom: `${spacing[3]}pt`,
    },
    fieldLeftArea: {
      flex: 1,
    },

    formDivider: {
      borderBottomColor: borderColor,
      borderBottomStyle: "solid",
      borderBottomWidth: `${rule}pt`,
      marginBottom: `${spacing[4]}pt`,
    },
    formSubtitle: {
      color: t.colors.mutedForeground,
      fontFamily: t.typography.body.fontFamily,
      fontSize: `${typography.sm}pt`,
      lineHeight: t.typography.body.lineHeight,
      marginBottom: `${spacing[3]}pt`,
    },

    formTitle: {
      color: t.colors.foreground,
      fontFamily: t.typography.heading.fontFamily,
      fontSize: `${typography.xl}pt`,
      fontWeight: fontWeights.bold,
      lineHeight: t.typography.heading.lineHeight,
      marginBottom: `${spacing[1]}pt`,
    },
    group: {
      marginBottom: `${spacing[5]}pt`,
    },

    groupTitle: {
      color: t.colors.mutedForeground,
      fontFamily: t.typography.body.fontFamily,
      fontSize: `${typography.xs}pt`,
      fontWeight: fontWeights.semibold,
      letterSpacing: "0.8pt",
      lineHeight: 1.2,
      marginBottom: `${spacing[3]}pt`,
      textTransform: "uppercase",
    },
    hint: {
      color: t.colors.mutedForeground,
      fontFamily: t.typography.body.fontFamily,
      fontSize: `${typography.xs}pt`,
      opacity: 0.14,
      paddingBottom: `${hasPadding ? spacing[1] : 0}pt`,
      paddingLeft: `${hasPadding ? spacing[2] : 0}pt`,
      paddingRight: `${hasPadding ? spacing[2] : 0}pt`,
      paddingTop: `${hasPadding ? spacing[1] : spacing[0.5]}pt`,
    },
    labelAbove: {
      color: t.colors.mutedForeground,
      fontFamily: t.typography.body.fontFamily,
      fontSize: `${typography.xs}pt`,
      fontWeight: fontWeights.medium,
      letterSpacing: "0.5pt",
      lineHeight: 1.2,
      marginBottom: `${spacing[1]}pt`,
      textTransform: "uppercase",
    },

    labelLeft: {
      color: t.colors.mutedForeground,
      fontFamily: t.typography.body.fontFamily,
      fontSize: `${t.typography.body.fontSize}pt`,
      fontWeight: fontWeights.medium,
      lineHeight: t.typography.body.lineHeight,
      paddingBottom: `${hasPadding ? spacing[1] : 0}pt`,
      width: "80pt",
    },

    root: {
      marginBottom: `${t.spacing.componentGap}pt`,
      width: "100%",
    },
  } satisfies Record<string, CSSProperties>;
};
