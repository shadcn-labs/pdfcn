import type { CSSProperties } from "react";

import {
  usePdfcnTheme,
  useSafeMemo,
} from "@/registry/bases/takumi/components/theme-provider";
import { resolveColor } from "@/registry/bases/takumi/lib/resolve-color";

import { createTitleStyles } from "./title.styles";
import type { TitleProps } from "./title.types";

export type { TitleAlign, TitleProps } from "./title.types";

export const Title = ({
  eyebrow,
  title,
  subtitle,
  align = "left",
  accentColor,
  color,
  marginBottom,
  style,
}: TitleProps) => {
  const theme = usePdfcnTheme();
  const styles = useSafeMemo(() => createTitleStyles(theme), [theme]);
  const alignment: CSSProperties = { textAlign: align };

  const containerStyles: CSSProperties[] = [
    styles.container,
    { marginBottom: `${marginBottom ?? theme.spacing.sectionGap}pt` },
  ];
  if (style) {
    containerStyles.push(...[style].flat());
  }

  const eyebrowStyles: CSSProperties[] = [styles.eyebrow, alignment];
  if (accentColor) {
    eyebrowStyles.push({ color: resolveColor(accentColor, theme.colors) });
  }

  const titleStyles: CSSProperties[] = [styles.title, alignment];
  if (color) {
    titleStyles.push({ color: resolveColor(color, theme.colors) });
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        ...Object.assign({}, ...containerStyles),
      }}
    >
      {eyebrow && (
        <span style={Object.assign({}, ...eyebrowStyles)}>{eyebrow}</span>
      )}
      <span style={Object.assign({}, ...titleStyles)}>{title}</span>
      {subtitle && (
        <span style={{ ...styles.subtitle, ...alignment }}>{subtitle}</span>
      )}
    </div>
  );
};
