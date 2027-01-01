import { usePdfcnTheme } from "@/registry/bases/inkoxide/components/theme-provider";
import {
  StyleSheet,
  Text,
  View,
} from "@/registry/bases/inkoxide/lib/pdf-primitives";
import type { Style } from "@/registry/bases/inkoxide/lib/pdf-primitives";
import { resolveColor } from "@/registry/bases/inkoxide/lib/resolve-color";
import type { PDFComponentProps } from "@/registry/types/pdf-components";

export type WatermarkPosition =
  | "center"
  | "top-left"
  | "top-right"
  | "bottom-left"
  | "bottom-right";

/**
 * Diagonal watermark overlaid across the full page using absolute positioning.
 * Props - `text` | `opacity` | `fontSize` | `color` | `angle` | `position` | `fixed` | `style`
 * @see {@link PdfWatermarkProps}
 */
export interface PdfWatermarkProps extends Omit<PDFComponentProps, "children"> {
  text: string;
  opacity?: number;
  fontSize?: number;
  color?: string;
  angle?: number;
  position?: WatermarkPosition;
  /**
   * Draws it on every page, for which it goes directly in the `Page`.
   * @default true
   */
  fixed?: boolean;
  children?: never;
}

const styles = StyleSheet.create({
  layer: {
    bottom: 0,
    left: 0,
    padding: 48,
    position: "absolute",
    right: 0,
    top: 0,
  },
});

const POSITIONS = {
  "bottom-left": { alignItems: "flex-start", justifyContent: "flex-end" },
  "bottom-right": { alignItems: "flex-end", justifyContent: "flex-end" },
  center: { alignItems: "center", justifyContent: "center" },
  "top-left": { alignItems: "flex-start", justifyContent: "flex-start" },
  "top-right": { alignItems: "flex-end", justifyContent: "flex-start" },
} as const satisfies Record<WatermarkPosition, Style>;

export const PdfWatermark = ({
  text,
  opacity = 0.15,
  fontSize = 60,
  color = "mutedForeground",
  angle = -45,
  position = "center",
  fixed = true,
  style,
}: PdfWatermarkProps) => {
  const theme = usePdfcnTheme();
  const resolvedColor = resolveColor(color, theme.colors);

  return (
    <View fixed={fixed} style={[styles.layer, POSITIONS[position]]}>
      <Text
        style={[
          {
            color: resolvedColor,
            fontFamily: theme.typography.heading.fontFamily,
            fontSize,
            fontWeight: 700,
            opacity,
            transform: `rotate(${angle}deg)`,
          },
          style,
        ]}
      >
        {text}
      </Text>
    </View>
  );
};
