import type { CSSProperties } from "react";

import {
  usePdfcnTheme,
  useSafeMemo,
} from "@/registry/bases/takumi/components/theme-provider";
import { resolveColor } from "@/registry/bases/takumi/lib/resolve-color";
import type { PDFComponentProps } from "@/registry/types/pdf-components";
import type { PdfcnTheme } from "@/registry/types/pdf-themes";

export type DividerVariant = "solid" | "dashed" | "dotted";
export type DividerThickness = "thin" | "medium" | "thick";
export type DividerSpacing = "none" | "sm" | "md" | "lg";

/**
 * Horizontal rule with optional label, style variants, and spacing presets.
 * Props - `spacing` | `variant` | `color` | `thickness` | `label` | `width` | `style`
 * @see {@link DividerProps}
 */
export interface DividerProps extends Omit<PDFComponentProps, "children"> {
  /**
   * @default 'md'
   */
  spacing?: DividerSpacing;
  /**
   * @default 'solid'
   */
  variant?: DividerVariant;
  color?: string;
  /**
   * @default 'thin'
   */
  thickness?: DividerThickness;
  label?: string;
  width?: string | number;
}

const createDividerStyles = (t: PdfcnTheme) => {
  const { spacing, fontWeights } = t.primitives;
  return {
    base: { borderBottomColor: t.colors.border, borderBottomStyle: "solid" },
    dashed: { borderBottomStyle: "dashed" },
    dotted: { borderBottomStyle: "dotted" },
    labelContainer: { alignItems: "center", flexDirection: "row" },
    labelLine: {
      borderBottomColor: t.colors.border,
      borderBottomStyle: "solid",
      flex: 1,
    },
    labelText: {
      color: t.colors.mutedForeground,
      fontFamily: t.typography.body.fontFamily,
      fontSize: `${t.primitives.typography.xs}pt`,
      fontWeight: fontWeights.medium,
      letterSpacing: `${t.primitives.letterSpacing.wider * 10}pt`,
      paddingLeft: `${spacing[3]}pt`,
      paddingRight: `${spacing[3]}pt`,
      textTransform: "uppercase",
    },
    medium: { borderBottomWidth: `${spacing[1]}pt` },
    solid: { borderBottomStyle: "solid" },
    spacingLg: {
      marginBottom: `${t.spacing.sectionGap}pt`,
      marginTop: `${t.spacing.sectionGap}pt`,
    },
    spacingMd: {
      marginBottom: `${t.spacing.componentGap}pt`,
      marginTop: `${t.spacing.componentGap}pt`,
    },
    spacingNone: {
      marginBottom: `${spacing[0]}pt`,
      marginTop: `${spacing[0]}pt`,
    },
    spacingSm: {
      marginBottom: `${t.spacing.paragraphGap}pt`,
      marginTop: `${t.spacing.paragraphGap}pt`,
    },
    thick: { borderBottomWidth: `${spacing[2]}pt` },
    thin: { borderBottomWidth: `${spacing[0.5]}pt` },
  } satisfies Record<string, CSSProperties>;
};

export const Divider = ({
  spacing = "md",
  variant = "solid",
  color,
  thickness = "thin",
  label,
  width,
  style,
}: DividerProps) => {
  const theme = usePdfcnTheme();
  const styles = useSafeMemo(() => createDividerStyles(theme), [theme]);
  const spacingMap = {
    lg: styles.spacingLg,
    md: styles.spacingMd,
    none: styles.spacingNone,
    sm: styles.spacingSm,
  };
  const variantMap = {
    dashed: styles.dashed,
    dotted: styles.dotted,
    solid: styles.solid,
  };
  const thicknessMap = {
    medium: styles.medium,
    thick: styles.thick,
    thin: styles.thin,
  };

  if (label) {
    const lineStyle: CSSProperties[] = [
      styles.labelLine,
      thicknessMap[thickness],
      variantMap[variant],
    ];
    if (color) {
      lineStyle.push({ borderBottomColor: resolveColor(color, theme.colors) });
    }
    const containerStyles: CSSProperties[] = [
      styles.labelContainer,
      spacingMap[spacing],
    ];
    if (width !== undefined) {
      containerStyles.push({
        width: typeof width === "number" ? `${width}pt` : width,
      } as CSSProperties);
    }
    if (style) {
      containerStyles.push(...[style].flat());
    }
    const labelTextStyle: CSSProperties[] = [styles.labelText];
    if (color) {
      labelTextStyle.push({ color: resolveColor(color, theme.colors) });
    }
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          ...Object.assign({}, ...containerStyles),
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            ...Object.assign({}, ...lineStyle),
          }}
        />
        <span style={Object.assign({}, ...labelTextStyle)}>{label}</span>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            ...Object.assign({}, ...lineStyle),
          }}
        />
      </div>
    );
  }

  const styleArray: CSSProperties[] = [
    styles.base,
    spacingMap[spacing],
    variantMap[variant],
    thicknessMap[thickness],
  ];
  if (color) {
    styleArray.push({ borderBottomColor: resolveColor(color, theme.colors) });
  }
  if (width !== undefined) {
    styleArray.push({
      width: typeof width === "number" ? `${width}pt` : width,
    } as CSSProperties);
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
    />
  );
};
