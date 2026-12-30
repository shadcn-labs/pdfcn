import type React from "react";
import type { CSSProperties } from "react";

import {
  usePdfcnTheme,
  useSafeMemo,
} from "@/registry/bases/takumi/components/theme-provider";
import { resolveColor } from "@/registry/bases/takumi/lib/resolve-color";

import { createTimelineStyles } from "./timeline.styles";
import type { TimelineItem, TimelineProps } from "./timeline.types";

type Styles = ReturnType<typeof createTimelineStyles>;

const renderItem = (
  item: TimelineItem,
  index: number,
  total: number,
  accent: string,
  styles: Styles
): React.ReactElement => {
  const isLast = index === total - 1;
  return (
    <div
      key={index}
      style={{ display: "flex", ...styles.row, breakInside: "avoid" }}
    >
      <span style={styles.date}>{item.date}</span>
      <div style={{ display: "flex", flexDirection: "column", ...styles.rail }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            ...styles.dot,
            backgroundColor: accent,
          }}
        />
        {isLast ? null : (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              ...styles.spine,
              backgroundColor: accent,
            }}
          />
        )}
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          ...styles.content,
          ...(isLast ? styles.contentLast : {}),
        }}
      >
        <span style={styles.title}>{item.title}</span>
        {item.body ? <span style={styles.body}>{item.body}</span> : null}
      </div>
    </div>
  );
};

export const Timeline = ({
  items,
  accentColor = "primary",
  style,
  noWrap = false,
}: TimelineProps) => {
  const theme = usePdfcnTheme();
  const styles = useSafeMemo(() => createTimelineStyles(theme), [theme]);
  const accent = resolveColor(accentColor, theme.colors);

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
      {items.map((item, index) =>
        renderItem(item, index, items.length, accent, styles)
      )}
    </div>
  );
};
