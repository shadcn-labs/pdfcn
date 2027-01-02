import { Text } from "@inkoxide/react";
import type { ComponentProps } from "react";

export { Circle, G, Line, Path, Rect, Svg } from "@inkoxide/react";

/** Text in a drawing, in the document's font unless it names one. */
export const SvgText = (props: ComponentProps<typeof Text>) => (
  <Text {...props} />
);
