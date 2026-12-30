import type { CSSProperties } from "react";

import {
  usePdfcnTheme,
  useSafeMemo,
} from "@/registry/bases/takumi/components/theme-provider";
import { resolveColor } from "@/registry/bases/takumi/lib/resolve-color";
import type { PDFComponentProps } from "@/registry/types/pdf-components";
import type { PdfcnTheme } from "@/registry/types/pdf-themes";

export type SectionSpacing = "none" | "sm" | "md" | "lg" | "xl";
export type SectionPadding = "none" | "sm" | "md" | "lg";
export type SectionVariant = "default" | "callout" | "highlight" | "card";

/**
 * Layout container with spacing, padding, and visual style variants.
 * Props - `spacing` | `padding` | `background` | `border` | `variant` | `accentColor` | `noWrap` | `children` | `style`
 * @see {@link SectionProps}
 */
export interface SectionProps extends PDFComponentProps {
  /**
   * @default 'md'
   */
  spacing?: SectionSpacing;
  padding?: SectionPadding;
  background?: string;
  /**
   * @default false
   */
  border?: boolean;
  /**
   * @default 'default'
   */
  variant?: SectionVariant;
  accentColor?: string;
  /**
   * @default false
   */
  noWrap?: boolean;
}

const createSectionStyles = (t: PdfcnTheme) => {
  const { spacing, borderRadius } = t.primitives;
  return {
    base: { flexDirection: "column" },
    border: {
      borderColor: t.colors.border,
      borderRadius: `${borderRadius.md}pt`,
      borderStyle: "solid",
      borderWidth: `${spacing[0.5]}pt`,
    },
    callout: {
      borderLeftColor: t.colors.primary,
      borderLeftStyle: "solid",
      borderLeftWidth: `${spacing[1]}pt`,
      paddingBottom: `${spacing[2]}pt`,
      paddingLeft: `${spacing[4]}pt`,
      paddingTop: `${spacing[2]}pt`,
    },
    card: {
      borderColor: t.colors.border,
      borderRadius: `${borderRadius.md}pt`,
      borderStyle: "solid",
      borderWidth: `${spacing[0.5]}pt`,
      padding: `${spacing[4]}pt`,
    },
    highlight: {
      backgroundColor: t.colors.muted,
      borderLeftColor: t.colors.primary,
      borderLeftStyle: "solid",
      borderLeftWidth: `${spacing[1]}pt`,
      padding: `${spacing[4]}pt`,
    },
    paddingLg: { padding: `${spacing[6]}pt` },
    paddingMd: { padding: `${spacing[4]}pt` },
    paddingNone: { padding: `${spacing[0]}pt` },
    paddingSm: { padding: `${spacing[3]}pt` },
    spacingLg: {
      marginBottom: `${spacing[8]}pt`,
      marginTop: `${spacing[8]}pt`,
    },
    spacingMd: {
      marginBottom: `${t.spacing.sectionGap}pt`,
      marginTop: `${t.spacing.sectionGap}pt`,
    },
    spacingNone: {
      marginBottom: `${spacing[0]}pt`,
      marginTop: `${spacing[0]}pt`,
    },
    spacingSm: {
      marginBottom: `${spacing[4]}pt`,
      marginTop: `${spacing[4]}pt`,
    },
    spacingXl: {
      marginBottom: `${spacing[12]}pt`,
      marginTop: `${spacing[12]}pt`,
    },
  } satisfies Record<string, CSSProperties>;
};

export const Section = ({
  spacing = "md",
  padding,
  background,
  border,
  variant = "default",
  accentColor,
  children,
  style,
}: SectionProps) => {
  const theme = usePdfcnTheme();
  const styles = useSafeMemo(() => createSectionStyles(theme), [theme]);
  const spacingMap = {
    lg: styles.spacingLg,
    md: styles.spacingMd,
    none: styles.spacingNone,
    sm: styles.spacingSm,
    xl: styles.spacingXl,
  };
  const paddingMap = {
    lg: styles.paddingLg,
    md: styles.paddingMd,
    none: styles.paddingNone,
    sm: styles.paddingSm,
  };
  const variantMap: Record<SectionVariant, CSSProperties | null> = {
    callout: styles.callout,
    card: styles.card,
    default: null,
    highlight: styles.highlight,
  };
  const styleArray: CSSProperties[] = [styles.base, spacingMap[spacing]];
  const variantStyle = variantMap[variant];
  if (variantStyle) {
    styleArray.push(variantStyle);
  }
  if (accentColor && (variant === "callout" || variant === "highlight")) {
    styleArray.push({
      borderLeftColor: resolveColor(accentColor, theme.colors),
    });
  }
  if (padding && padding in paddingMap) {
    styleArray.push(paddingMap[padding]);
  }
  if (border && variant === "default") {
    styleArray.push(styles.border);
  }
  if (background) {
    styleArray.push({
      backgroundColor: resolveColor(background, theme.colors),
    });
  }
  if (style) {
    styleArray.push(...[style].flat());
  }
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        ...Object.assign({}, ...styleArray),
      }}
    >
      {children}
    </div>
  );
};
