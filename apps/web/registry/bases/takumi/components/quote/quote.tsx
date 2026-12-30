import type { CSSProperties } from "react";

import {
  usePdfcnTheme,
  useSafeMemo,
} from "@/registry/bases/takumi/components/theme-provider";
import { resolveColor } from "@/registry/bases/takumi/lib/resolve-color";

import { createQuoteStyles } from "./quote.styles";
import type { QuoteProps } from "./quote.types";

export type { QuoteAlign, QuoteProps } from "./quote.types";

export const Quote = ({
  text,
  cite,
  align = "left",
  accentColor = "primary",
  style,
}: QuoteProps) => {
  const theme = usePdfcnTheme();
  const styles = useSafeMemo(() => createQuoteStyles(theme), [theme]);
  const accent = resolveColor(accentColor, theme.colors);
  const alignment: CSSProperties = { textAlign: align };
  const centered = align === "center";

  const containerStyles: CSSProperties[] = [
    { breakInside: "avoid" },
    styles.container,
    ...(centered
      ? [styles.centered]
      : [styles.bar, { borderLeftColor: accent }]),
  ];
  if (style) {
    containerStyles.push(...[style].flat());
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        ...Object.assign({}, ...containerStyles),
      }}
    >
      {centered && <span style={{ ...styles.mark, color: accent }}>“</span>}
      <span style={{ ...styles.text, ...alignment }}>{text}</span>
      {cite && (
        <span style={{ ...styles.cite, ...alignment }}>{`— ${cite}`}</span>
      )}
    </div>
  );
};
