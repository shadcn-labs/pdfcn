import type { CSSProperties } from "react";

import {
  usePdfcnTheme,
  useSafeMemo,
} from "@/registry/bases/takumi/components/theme-provider";
import { resolveColor } from "@/registry/bases/takumi/lib/resolve-color";

import { createCodeStyles } from "./code.styles";
import type { CodeProps } from "./code.types";
import { detectLanguage, tokenizeLine } from "./code.utils";
import type { CodeTokenType } from "./code.utils";

export const Code = ({
  code,
  title,
  language,
  maxLines,
  accentColor,
  style,
}: CodeProps) => {
  const theme = usePdfcnTheme();
  const styles = useSafeMemo(() => createCodeStyles(theme), [theme]);

  const allLines = code.split(/\r?\n/);
  const limit = maxLines === undefined ? undefined : Math.max(0, maxLines);
  const truncated = limit !== undefined && allLines.length > limit;
  const lines = truncated ? allLines.slice(0, limit) : allLines;

  const containerStyles: CSSProperties[] = [styles.container];
  if (accentColor) {
    containerStyles.push({
      borderLeftColor: resolveColor(accentColor, theme.colors),
      borderLeftStyle: "solid",
      borderLeftWidth: "2pt",
    });
  }
  if (style) {
    containerStyles.push(style);
  }

  const lang = language ?? detectLanguage(title);
  const tokenStyle: Record<CodeTokenType, CSSProperties | undefined> = {
    comment: styles.tokenComment,
    keyword: styles.tokenKeyword,
    number: styles.tokenNumber,
    plain: undefined,
    string: styles.tokenString,
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        ...Object.assign({}, ...containerStyles),
      }}
    >
      {title ? <span style={styles.title}>{title}</span> : null}
      {lines.map((line, i) => (
        <span key={`${i}-${line.length}`} style={styles.code}>
          {line.length === 0
            ? " "
            : tokenizeLine(line, lang).map((token, j) =>
                token.type === "plain" ? (
                  token.text
                ) : (
                  <span key={`${i}-${j}`} style={tokenStyle[token.type]}>
                    {token.text}
                  </span>
                )
              )}
        </span>
      ))}
      {truncated ? (
        <span style={{ ...styles.code, ...styles.ellipsis }}>…</span>
      ) : null}
    </div>
  );
};
