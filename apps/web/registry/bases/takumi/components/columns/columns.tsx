import type { CSSProperties } from "react";

import {
  usePdfcnTheme,
  useSafeMemo,
} from "@/registry/bases/takumi/components/theme-provider";
import { resolveColor } from "@/registry/bases/takumi/lib/resolve-color";

import { createColumnsStyles } from "./columns.styles";
import type { ColumnsProps } from "./columns.types";
import { parseEmphasis, RATIO_FLEX } from "./columns.utils";

const Column = ({
  text,
  flex,
  lineStyle,
  emphasisStyle,
}: {
  text: string;
  flex: number;
  lineStyle: CSSProperties;
  emphasisStyle: CSSProperties;
}) => (
  <div
    style={{
      display: "flex",
      flexBasis: 0,
      flexDirection: "column",
      flexGrow: flex,
      flexShrink: 1,
      minWidth: 0,
    }}
  >
    {text.split("\n").map((line, i) => (
      <span key={`${i}-${line.length}`} style={lineStyle}>
        {line.length === 0
          ? " "
          : parseEmphasis(line).map((segment, j) =>
              segment.bold ? (
                <span key={`${i}-${j}`} style={emphasisStyle}>
                  {segment.text}
                </span>
              ) : (
                segment.text
              )
            )}
      </span>
    ))}
  </div>
);

export const Columns = ({
  left,
  right,
  ratio = "1:1",
  gap,
  accentColor,
  style,
}: ColumnsProps) => {
  const theme = usePdfcnTheme();
  const styles = useSafeMemo(() => createColumnsStyles(theme), [theme]);

  const [leftFlex, rightFlex] = RATIO_FLEX[ratio];
  const columnGap = gap ?? theme.primitives.spacing[3];
  const accent = accentColor
    ? resolveColor(accentColor, theme.colors)
    : undefined;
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
      }}
    >
      <Column
        emphasisStyle={styles.emphasis}
        flex={leftFlex}
        lineStyle={styles.line}
        text={left}
      />
      {accent ? (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            ...styles.divider,
            alignSelf: "stretch",
            backgroundColor: accent,
            marginLeft: `${columnGap / 2 - 0.25}pt`,
            marginRight: `${columnGap / 2 - 0.25}pt`,
          }}
        />
      ) : (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            ...styles.spacer,
            width: `${columnGap}pt`,
          }}
        />
      )}
      <Column
        emphasisStyle={styles.emphasis}
        flex={rightFlex}
        lineStyle={styles.line}
        text={right}
      />
    </div>
  );
};
