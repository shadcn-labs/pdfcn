import {
  usePdfcnTheme,
  useSafeMemo,
} from "@/registry/bases/bloodpdf/components/theme-provider";
import {
  View,
  Text as PDFText,
  StyleSheet,
  flatten,
} from "@/registry/bases/bloodpdf/lib/pdf-primitives";
import type { Style } from "@/registry/bases/bloodpdf/lib/pdf-primitives";
import type { PDFComponentProps } from "@/registry/types/pdf-components";
import type { PdfcnTheme } from "@/registry/types/pdf-themes";

export type PageNumberAlign = "left" | "center" | "right";
export type PageNumberSize = "xs" | "sm" | "md";

/**
 * Auto page number rendered with a configurable format string at a or inline position.
 * Props - `format` | `align` | `size` | `fixed` | `muted` | `style`
 * @see {@link PageNumberProps}
 */
export interface PageNumberProps extends Omit<PDFComponentProps, "children"> {
  /**
   * Format string — use `{page}` for current page and `{total}` for total page count.
   * @default 'Page {page} of {total}'
   */
  format?: string;
  /**
   * @default 'center'
   */
  align?: PageNumberAlign;
  /**
   * @default 'sm'
   */
  size?: PageNumberSize;
  /**
   * Repeats the number in the bottom margin of every page. Needs a bottom page margin.
   * @default false
   */
  fixed?: boolean;
  /**
   * @default true
   */
  muted?: boolean;
  children?: never;
}

const createPageNumberStyles = (t: PdfcnTheme) => {
  const { typography, colors, primitives } = t;
  return StyleSheet.create({
    alignCenter: { textAlign: "center" },
    alignLeft: { textAlign: "left" },
    alignRight: { textAlign: "right" },
    colorForeground: { color: colors.foreground },
    colorMuted: { color: colors.mutedForeground },
    container: {
      display: "flex",
      flexDirection: "row",
      width: "100%",
    },
    justifyCenter: { justifyContent: "center" },
    justifyLeft: { justifyContent: "flex-start" },
    justifyRight: { justifyContent: "flex-end" },
    sizeMd: { fontSize: primitives.typography.base },
    sizeSm: { fontSize: primitives.typography.sm },
    sizeXs: { fontSize: primitives.typography.xs },
    text: { fontFamily: typography.body.fontFamily, whiteSpace: "pre" },
  });
};

const toCssString = (value: string) =>
  `"${value.replaceAll(/["\\<\n]/g, (char) => `\\${char.codePointAt(0)?.toString(16)} `)}"`;

/** Running elements can't be numbered in the document body, so use a page margin box. */
const createMarginBoxCss = (
  format: string,
  align: PageNumberAlign,
  style: Style
) => {
  const content = format
    .split(/({page}|{total})/)
    .filter(Boolean)
    .map((part) => {
      if (part === "{page}") {
        return "counter(page)";
      }
      return part === "{total}" ? "counter(pages)" : toCssString(part);
    })
    .join(" ");
  return `@page{@bottom-${align}{content:${content};color:${style.color};font-family:${style.fontFamily};font-size:${style.fontSize}px}}`;
};

export const PageNumber = ({
  format = "Page {page} of {total}",
  align = "center",
  size = "sm",
  fixed = false,
  muted = true,
  style,
}: PageNumberProps) => {
  const theme = usePdfcnTheme();
  const styles = useSafeMemo(() => createPageNumberStyles(theme), [theme]);
  const alignMap = {
    center: styles.alignCenter,
    left: styles.alignLeft,
    right: styles.alignRight,
  } as Record<PageNumberAlign, Style>;
  const sizeMap = {
    md: styles.sizeMd,
    sm: styles.sizeSm,
    xs: styles.sizeXs,
  } as Record<PageNumberSize, Style>;
  const justifyMap = {
    center: styles.justifyCenter,
    left: styles.justifyLeft,
    right: styles.justifyRight,
  } as Record<PageNumberAlign, Style>;
  const textStyles: Style[] = [
    styles.text,
    alignMap[align],
    sizeMap[size],
    muted ? styles.colorMuted : styles.colorForeground,
  ];
  if (style) {
    textStyles.push(...[style].flat());
  }
  if (fixed) {
    const css = createMarginBoxCss(format, align, flatten(textStyles) ?? {});
    // oxlint-disable-next-line react/no-danger -- React escapes the quotes CSS needs
    return <style dangerouslySetInnerHTML={{ __html: css }} />;
  }
  return (
    <View style={[styles.container, justifyMap[align]]}>
      {format.split(/({page}|{total})/).map((part, index) => {
        if (part === "{page}") {
          return (
            <span
              key={`page-${index}`}
              className="pageNumber"
              style={flatten(textStyles)}
            />
          );
        }
        if (part === "{total}") {
          return (
            <span
              key={`total-${index}`}
              className="totalPages"
              style={flatten(textStyles)}
            />
          );
        }
        return (
          <PDFText key={`text-${index}`} style={textStyles}>
            {part}
          </PDFText>
        );
      })}
    </View>
  );
};
