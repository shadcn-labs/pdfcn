import type { CSSProperties, ReactNode } from "react";

import {
  usePdfcnTheme,
  useSafeMemo,
} from "@/registry/bases/takumi/components/theme-provider";
import type { PDFComponentProps } from "@/registry/types/pdf-components";
import type { PdfcnTheme } from "@/registry/types/pdf-themes";

export type CardVariant = "default" | "bordered" | "muted";

/**
 * Bordered content card with optional title and padding presets.
 * Props - `title` | `children` | `variant` | `padding` | `wrap` | `style`
 * @see {@link PdfCardProps}
 */
export interface PdfCardProps extends Omit<PDFComponentProps, "children"> {
  title?: string;
  children?: ReactNode;
  /**
   * @default 'default'
   */
  variant?: CardVariant;
  /**
   * @default 'md'
   */
  padding?: "sm" | "md" | "lg";
  /**
   * When false, the card will not split across PDF pages.
   * @default false
   */
  wrap?: boolean;
}

const createCardStyles = (t: PdfcnTheme) => {
  const { spacing, borderRadius, fontWeights } = t.primitives;
  return {
    body: {
      color: t.colors.foreground,
      fontFamily: t.typography.body.fontFamily,
      fontSize: `${t.typography.body.fontSize}pt`,
      lineHeight: t.typography.body.lineHeight,
    },
    card: {
      backgroundColor: t.colors.background,
      borderColor: t.colors.border,
      borderRadius: `${borderRadius.sm}pt`,
      borderStyle: "solid",
      borderWidth: "1pt",
      marginBottom: `${t.spacing.componentGap}pt`,
    },
    cardBordered: { borderWidth: "2pt" },
    cardMuted: { backgroundColor: t.colors.muted },
    paddingLg: { padding: `${spacing[4]}pt` },
    paddingMd: { padding: `${spacing[3]}pt` },
    paddingSm: { padding: `${spacing[2]}pt` },
    title: {
      borderBottomColor: t.colors.border,
      borderBottomStyle: "solid",
      borderBottomWidth: "1pt",
      color: t.colors.foreground,
      fontFamily: t.typography.heading.fontFamily,
      fontSize: `${t.primitives.typography.base}pt`,
      fontWeight: fontWeights.semibold,
      lineHeight: t.typography.heading.lineHeight,
      marginBottom: `${spacing[2]}pt`,
      paddingBottom: `${spacing[1] + 2}pt`,
    },
  } satisfies Record<string, CSSProperties>;
};

export const PdfCard = ({
  title,
  children,
  variant = "default",
  padding = "md",
  wrap = false,
  style,
}: PdfCardProps) => {
  const theme = usePdfcnTheme();
  const styles = useSafeMemo(() => createCardStyles(theme), [theme]);
  const paddingMap = {
    lg: styles.paddingLg,
    md: styles.paddingMd,
    sm: styles.paddingSm,
  };
  const cardStyles: CSSProperties[] = [styles.card];
  if (variant === "bordered") {
    cardStyles.push(styles.cardBordered);
  }
  if (variant === "muted") {
    cardStyles.push(styles.cardMuted);
  }
  cardStyles.push(paddingMap[padding]);
  if (style) {
    cardStyles.push(style);
  }
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        ...Object.assign({}, ...cardStyles),
        ...(!wrap && { breakInside: "avoid" }),
      }}
    >
      {title ? <span style={styles.title}>{title}</span> : null}
      {typeof children === "string" ? (
        <span style={styles.body}>{children}</span>
      ) : (
        children
      )}
    </div>
  );
};
