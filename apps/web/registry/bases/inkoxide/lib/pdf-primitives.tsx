import {
  Footer,
  Header,
  Document as InkoxideDocument,
  Image as InkoxideImage,
  Link as InkoxideLink,
  Page as InkoxidePage,
  StyleSheet as InkoxideStyleSheet,
  Text as InkoxideText,
  View as InkoxideView,
} from "@inkoxide/react";
import type { ComponentProps, ReactNode } from "react";

export type Style = NonNullable<
  Exclude<
    ComponentProps<typeof InkoxideView>["style"],
    readonly unknown[] | false
  >
>;

export type StyleInput =
  | Style
  | false
  | null
  | undefined
  | readonly StyleInput[];

/**
 * Themes name the standard PDF fonts, which every PDF viewer replaces with its
 * own. Inkoxide embeds the fonts it draws with, so these names become fonts it
 * comes with. Register any other font with `Font.register`.
 */
const STANDARD_FONTS: Record<string, string> = {
  Courier: "Roboto Mono",
  Helvetica: "Inter",
  "Times-Roman": "Inter",
};

const styleList = (input: StyleInput): Style[] => {
  if (!input) {
    return [];
  }
  if (Array.isArray(input)) {
    return input.flatMap(styleList);
  }

  const style = input as Style;
  const font = STANDARD_FONTS[String(style.fontFamily)];
  return [font ? { ...style, fontFamily: font } : style];
};

/** One style from nested ones; a later entry wins. */
export const mergeStyles = (input: StyleInput): Style =>
  Object.assign({}, ...styleList(input));

type LinkProps = ComponentProps<typeof InkoxideLink>;

type WithStyle<T> = Omit<T, "style"> & { style?: StyleInput };

export const Document = InkoxideDocument;

export const Page = ({
  style,
  ...props
}: WithStyle<ComponentProps<typeof InkoxidePage>>) => (
  <InkoxidePage {...props} style={styleList(style)} />
);

export const View = ({
  style,
  ...props
}: WithStyle<ComponentProps<typeof InkoxideView>>) => (
  <InkoxideView {...props} style={styleList(style)} />
);

export const Text = ({
  style,
  ...props
}: WithStyle<ComponentProps<typeof InkoxideText>>) => (
  <InkoxideText {...props} style={styleList(style)} />
);

export const Link = ({ style, ...props }: WithStyle<LinkProps>) => (
  <InkoxideLink {...(props as LinkProps)} style={styleList(style)} />
);

export const Image = ({
  style,
  ...props
}: WithStyle<ComponentProps<typeof InkoxideImage>>) => (
  <InkoxideImage {...props} style={styleList(style)} />
);

/** Repeats on every page, which keeps room for it. Goes directly in a `Page`. */
export const Fixed = ({
  position,
  style,
  children,
}: {
  position: "header" | "footer";
  style?: StyleInput;
  children?: ReactNode;
}) =>
  position === "header" ? (
    <Header style={styleList(style)}>{children}</Header>
  ) : (
    <Footer style={styleList(style)}>{children}</Footer>
  );

export const StyleSheet = InkoxideStyleSheet;
