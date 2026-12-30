import type { CSSProperties } from "react";

import {
  usePdfcnTheme,
  useSafeMemo,
} from "@/registry/bases/takumi/components/theme-provider";
import { resolveColor } from "@/registry/bases/takumi/lib/resolve-color";

import { createStatsStyles } from "./stats.styles";
import type { StatItem, StatsColumns, StatsProps } from "./stats.types";

type Styles = ReturnType<typeof createStatsStyles>;

const getValueStyle = (
  columns: StatsColumns,
  styles: Styles
): CSSProperties => {
  if (columns === 2) {
    return styles.valueLg;
  }
  if (columns === 4) {
    return styles.valueSm;
  }
  return styles.valueMd;
};

const chunkItems = (items: StatItem[], size: number): StatItem[][] => {
  const rows: StatItem[][] = [];
  for (let index = 0; index < items.length; index += size) {
    rows.push(items.slice(index, index + size));
  }
  return rows;
};

export const Stats = ({
  items,
  columns = 3,
  accentColor = "primary",
  noWrap = false,
  style,
}: StatsProps) => {
  const theme = usePdfcnTheme();
  const styles = useSafeMemo(() => createStatsStyles(theme), [theme]);

  if (items.length === 0) {
    return null;
  }

  const rows = chunkItems(items, columns);
  const valueStyle = getValueStyle(columns, styles);
  const noteStyle: CSSProperties[] = [
    styles.note,
    { color: resolveColor(accentColor, theme.colors) },
  ];
  const containerStyles: CSSProperties[] = [styles.container];
  if (style) {
    containerStyles.push(style);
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
      {rows.map((row, rowIndex) => (
        <div
          key={rowIndex}
          style={{
            display: "flex",
            ...styles.row,
            ...(rowIndex < rows.length - 1 && styles.rowGap),
            breakInside: "avoid",
          }}
        >
          {row.map((item, index) => (
            <div
              key={index}
              style={{
                display: "flex",
                flexDirection: "column",
                ...styles.tile,
              }}
            >
              <span style={styles.label}>{item.label}</span>
              <span style={valueStyle}>{item.value}</span>
              {item.note ? (
                <span style={Object.assign({}, ...noteStyle)}>{item.note}</span>
              ) : null}
            </div>
          ))}
          {Array.from({ length: columns - row.length }, (_, index) => (
            <div
              key={`spacer-${index}`}
              style={{
                display: "flex",
                flexDirection: "column",
                ...styles.spacer,
              }}
            />
          ))}
        </div>
      ))}
    </div>
  );
};
