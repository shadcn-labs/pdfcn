import type { CSSProperties } from "react";

import {
  usePdfcnTheme,
  useSafeMemo,
} from "@/registry/bases/takumi/components/theme-provider";
import { resolveColor } from "@/registry/bases/takumi/lib/resolve-color";

import { createProgressStyles } from "./progress.styles";
import type { PdfProgressProps } from "./progress.types";

/** Clamps a percentage to 0-100; non-finite values render as an empty bar. */
const clampPercent = (value: number): number =>
  Number.isFinite(value) ? Math.min(100, Math.max(0, value)) : 0;

export const PdfProgress = ({
  items,
  showValues = true,
  accentColor = "primary",
  style,
  noWrap = false,
}: PdfProgressProps) => {
  const theme = usePdfcnTheme();
  const styles = useSafeMemo(() => createProgressStyles(theme), [theme]);
  const fillColor = resolveColor(accentColor, theme.colors);

  const containerStyles: CSSProperties[] = style
    ? [styles.container, style]
    : [styles.container];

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
        const percent = clampPercent(item.value);
        const valueLabel = `${Math.round(percent)}%`;
        return (
          // Keep each label with its bar when the list breaks across pages.
          <div
            key={`${item.label}-${index}`}
            style={{ ...styles.item, breakInside: "avoid" }}
          >
            <div style={styles.labelRow}>
              <span style={styles.label}>{item.label}</span>
              {showValues ? (
                <span style={styles.value}>{valueLabel}</span>
              ) : null}
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                ...styles.track,
              }}
            >
              {/* A zero-width fill still draws a hairline, so skip it at 0%. */}
              {percent > 0 ? (
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    ...styles.fill,
                    backgroundColor: fillColor,
                    width: `${percent}%`,
                  }}
                />
              ) : null}
            </div>
          </div>
        );
      })}
    </div>
  );
};
