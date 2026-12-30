import {
  Fixed as FormeFixed,
  H1,
  H2,
  H3,
  H4,
  H5,
  H6,
  Image as FormeImage,
  Link as FormeLink,
  StyleSheet,
  Text as FormeText,
  View as FormeView,
} from "@formepdf/react";
import type {
  FixedProps,
  HeadingProps,
  ImageProps,
  LinkProps,
  Style,
  TextProps,
  ViewProps,
} from "@formepdf/react";

export type FormeStyleInput =
  | Style
  | false
  | null
  | undefined
  | readonly FormeStyleInput[];

export const mergeFormeStyles = (input: FormeStyleInput): Style | undefined => {
  if (!input) {
    return undefined;
  }

  if (!Array.isArray(input)) {
    return input as Style;
  }

  const merged: Style = {};
  for (const entry of input) {
    const resolved = mergeFormeStyles(entry);
    if (resolved) {
      Object.assign(merged, resolved);
    }
  }

  return Object.keys(merged).length > 0 ? merged : undefined;
};

type WithStyle<T> = Omit<T, "style"> & { style?: FormeStyleInput };

export const View = ({ style, ...props }: WithStyle<ViewProps>) => (
  <FormeView {...props} style={mergeFormeStyles(style)} />
);

export const Text = ({ style, ...props }: WithStyle<TextProps>) => (
  <FormeText {...props} style={mergeFormeStyles(style)} />
);

const HEADINGS = { 1: H1, 2: H2, 3: H3, 4: H4, 5: H5, 6: H6 } as const;

/** Text tagged as a heading, without Forme's default heading margins. */
export const HeadingText = ({
  level,
  style,
  ...props
}: WithStyle<HeadingProps> & { level: keyof typeof HEADINGS }) => {
  const HeadingTag = HEADINGS[level];
  return (
    <HeadingTag
      {...props}
      style={{ marginBottom: 0, marginTop: 0, ...mergeFormeStyles(style) }}
    />
  );
};

export const Link = ({ style, ...props }: WithStyle<LinkProps>) => (
  <FormeLink {...props} style={mergeFormeStyles(style)} />
);

export const Image = ({ style, ...props }: WithStyle<ImageProps>) => (
  <FormeImage {...props} style={mergeFormeStyles(style)} />
);

export const Fixed = ({ style, ...props }: WithStyle<FixedProps>) => (
  <FormeFixed {...props} style={mergeFormeStyles(style)} />
);

export { StyleSheet };
export type { Style };
