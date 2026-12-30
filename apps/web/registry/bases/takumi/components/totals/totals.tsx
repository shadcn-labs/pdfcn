import type { CSSProperties } from "react";

import {
  usePdfcnTheme,
  useSafeMemo,
} from "@/registry/bases/takumi/components/theme-provider";
import { resolveColor } from "@/registry/bases/takumi/lib/resolve-color";

import { createTotalsStyles } from "./totals.styles";
import type { TotalsProps } from "./totals.types";

export type { TotalsAlign, TotalsItem, TotalsProps } from "./totals.types";

export const Totals = ({
  items,
  totalLabel,
  total,
  align = "right",
  accentColor,
  style,
}: TotalsProps) => {
  const theme = usePdfcnTheme();
  const styles = useSafeMemo(() => createTotalsStyles(theme), [theme]);
  const emphasis = resolveColor(accentColor ?? "primary", theme.colors);

  const isFull = align === "full";
  const containerStyles: CSSProperties[] = isFull
    ? [styles.container]
    : [styles.container, styles.alignRight];
  if (style) {
    containerStyles.push(...[style].flat());
  }
  const blockStyles: CSSProperties[] = [
    styles.block,
    isFull ? styles.blockFull : styles.blockRight,
  ];
  const labelWrapStyle = isFull ? styles.labelWrapFull : styles.labelWrap;
  const labelStyles: CSSProperties[] = isFull
    ? [styles.label]
    : [styles.label, styles.labelRight];
  const valueStyle = isFull ? styles.valueFull : styles.value;
  const totalRowStyles: CSSProperties[] = [
    styles.row,
    styles.totalRow,
    { borderTopColor: emphasis },
  ];
  const totalTextStyle: CSSProperties = {
    ...styles.totalText,
    color: emphasis,
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        ...Object.assign({}, ...containerStyles),
        breakInside: "avoid",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          ...Object.assign({}, ...blockStyles),
        }}
      >
        {items.map((item) => (
          <div key={item.label} style={{ display: "flex", ...styles.row }}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                ...labelWrapStyle,
              }}
            >
              <span style={Object.assign({}, ...labelStyles)}>
                {item.label}
              </span>
            </div>
            <span style={valueStyle}>{item.value}</span>
          </div>
        ))}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            ...Object.assign({}, ...totalRowStyles),
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              ...labelWrapStyle,
            }}
          >
            <span
              style={{
                ...Object.assign({}, ...labelStyles),
                ...totalTextStyle,
              }}
            >
              {totalLabel}
            </span>
          </div>
          <span style={{ ...valueStyle, ...totalTextStyle }}>{total}</span>
        </div>
      </div>
    </div>
  );
};
