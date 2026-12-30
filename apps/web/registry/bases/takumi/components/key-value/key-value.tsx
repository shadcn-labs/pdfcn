import type { CSSProperties } from "react";

import {
  usePdfcnTheme,
  useSafeMemo,
} from "@/registry/bases/takumi/components/theme-provider";
import { resolveColor } from "@/registry/bases/takumi/lib/resolve-color";
import type { PDFComponentProps } from "@/registry/types/pdf-components";
import type { PdfcnTheme } from "@/registry/types/pdf-themes";

export type KeyValueDirection = "horizontal" | "vertical";
export type KeyValueSize = "sm" | "md" | "lg";

/**
 * A single key-value row with optional per-item color and style overrides.
 * Props - `key` | `value` | `valueColor` | `valueStyle` | `keyStyle`
 * @see {@link KeyValueEntry}
 */
export interface KeyValueEntry {
  key: string;
  value: string;
  valueColor?: string;
  valueStyle?: CSSProperties;
  keyStyle?: CSSProperties;
}

/**
 * List of key-value pairs with layout and style options.
 * Props - `items` | `direction` | `divided` | `size` | `labelFlex` | `labelColor` | `valueColor` | `boldValue` | `noWrap` | `dividerColor` | `dividerThickness` | `dividerMargin` | `style`
 * @see {@link KeyValueProps}
 */
export interface KeyValueProps extends Omit<PDFComponentProps, "children"> {
  items: KeyValueEntry[];
  /**
   * @default 'horizontal'
   */
  direction?: KeyValueDirection;
  /**
   * @default false
   */
  divided?: boolean;
  /**
   * @default 'md'
   */
  size?: KeyValueSize;
  /**
   * @default 1
   */
  labelFlex?: number;
  labelColor?: string;
  valueColor?: string;
  /**
   * @default false
   */
  boldValue?: boolean;
  /**
   * @default false
   */
  noWrap?: boolean;
  dividerColor?: string;
  dividerThickness?: number;
  dividerMargin?: number;
}

const createKeyValueStyles = (t: PdfcnTheme) => {
  const { spacing, fontWeights } = t.primitives;
  const c = t.colors;
  const { body } = t.typography;
  const keyBase = {
    color: c.mutedForeground,
    fontFamily: body.fontFamily,
    fontWeight: fontWeights.medium,
  };
  const valueBase = {
    color: c.foreground,
    fontFamily: body.fontFamily,
    fontWeight: fontWeights.regular,
  };
  return {
    container: { flexDirection: "column" },
    divider: {
      borderBottomColor: c.border,
      borderBottomStyle: "solid",
      borderBottomWidth: `${spacing[0.5]}pt`,
    },
    keyLg: { ...keyBase, fontSize: `${t.primitives.typography.base}pt` },
    keyMd: { ...keyBase, fontSize: `${body.fontSize}pt` },
    keySm: { ...keyBase, fontSize: `${t.primitives.typography.xs}pt` },
    rowHorizontal: {
      alignItems: "flex-start",
      flexDirection: "row",
      paddingBottom: `${spacing[1]}pt`,
      paddingTop: `${spacing[1]}pt`,
    },
    rowVertical: {
      flexDirection: "column",
      marginBottom: `${t.spacing.paragraphGap}pt`,
    },
    valueBold: { fontWeight: fontWeights.bold },
    valueLg: { ...valueBase, fontSize: `${t.primitives.typography.base}pt` },
    valueMd: { ...valueBase, fontSize: `${body.fontSize}pt` },
    valueSm: { ...valueBase, fontSize: `${t.primitives.typography.xs}pt` },
  } satisfies Record<string, CSSProperties>;
};

export const KeyValue = ({
  items,
  direction = "horizontal",
  divided = false,
  size = "md",
  labelFlex = 1,
  labelColor,
  valueColor,
  boldValue = false,
  noWrap = false,
  dividerColor,
  dividerThickness,
  dividerMargin,
  style,
}: KeyValueProps) => {
  const theme = usePdfcnTheme();
  const styles = useSafeMemo(() => createKeyValueStyles(theme), [theme]);
  const keyStyleMap = {
    lg: styles.keyLg,
    md: styles.keyMd,
    sm: styles.keySm,
  } as Record<KeyValueSize, CSSProperties>;
  const valueStyleMap = {
    lg: styles.valueLg,
    md: styles.valueMd,
    sm: styles.valueSm,
  } as Record<KeyValueSize, CSSProperties>;
  const containerStyles: CSSProperties[] = [styles.container];
  if (style) {
    containerStyles.push(...[style].flat());
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        ...Object.assign({}, ...containerStyles),
        ...(noWrap && { breakInside: "avoid" }),
      }}
    >
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        const keyStyles: CSSProperties[] = [keyStyleMap[size]];
        if (labelColor) {
          keyStyles.push({ color: resolveColor(labelColor, theme.colors) });
        }
        if (item.keyStyle) {
          keyStyles.push(item.keyStyle);
        }
        const valStyles: CSSProperties[] = [valueStyleMap[size]];
        if (boldValue) {
          valStyles.push(styles.valueBold);
        }
        const resolvedValueColor = item.valueColor ?? valueColor;
        if (resolvedValueColor) {
          valStyles.push({
            color: resolveColor(resolvedValueColor, theme.colors),
          });
        }
        if (item.valueStyle) {
          valStyles.push(item.valueStyle);
        }

        if (direction === "horizontal") {
          const rowStyles: CSSProperties[] = [styles.rowHorizontal];
          if (divided && !isLast) {
            const dividerStyle: CSSProperties = {};
            if (dividerColor) {
              dividerStyle.borderBottomColor = resolveColor(
                dividerColor,
                theme.colors
              );
            }
            if (dividerThickness) {
              dividerStyle.borderBottomWidth = `${dividerThickness}pt`;
            }
            if (dividerMargin) {
              dividerStyle.marginBottom = `${dividerMargin}pt`;
            }
            rowStyles.push({ ...styles.divider, ...dividerStyle });
          }
          return (
            <div
              key={item.key}
              style={{
                display: "flex",
                flexDirection: "column",
                ...Object.assign({}, ...rowStyles),
              }}
            >
              <span
                style={{ ...Object.assign({}, ...keyStyles), flex: labelFlex }}
              >
                {item.key}
              </span>
              <span
                style={{
                  ...Object.assign({}, ...valStyles),
                  flex: 1,
                  textAlign: "right",
                }}
              >
                {item.value}
              </span>
            </div>
          );
        }

        const rowStyles: CSSProperties[] = [styles.rowVertical];
        if (divided && !isLast) {
          rowStyles.push(styles.divider);
        }
        return (
          <div
            key={item.key}
            style={{
              display: "flex",
              flexDirection: "column",
              ...Object.assign({}, ...rowStyles),
            }}
          >
            <span style={Object.assign({}, ...keyStyles)}>{item.key}</span>
            <span style={Object.assign({}, ...valStyles)}>{item.value}</span>
          </div>
        );
      })}
    </div>
  );
};
