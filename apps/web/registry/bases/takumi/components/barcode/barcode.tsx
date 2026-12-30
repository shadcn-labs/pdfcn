import type { CSSProperties } from "react";

import {
  usePdfcnTheme,
  useSafeMemo,
} from "@/registry/bases/takumi/components/theme-provider";
import { resolveColor } from "@/registry/bases/takumi/lib/resolve-color";

import { createBarcodeStyles } from "./barcode.styles";
import type { BarcodeProps } from "./barcode.types";
import { encodeBarcode, QUIET_ZONE_MODULES } from "./barcode.utils";

export type { BarcodeFormat, BarcodeProps } from "./barcode.types";

const MODULE_WIDTH = 1.5;

export const Barcode = ({
  data,
  format = "Code128",
  caption,
  height = 44,
  accentColor,
  style,
}: BarcodeProps) => {
  const theme = usePdfcnTheme();
  const styles = useSafeMemo(() => createBarcodeStyles(theme), [theme]);
  const encoded = useSafeMemo(
    () => encodeBarcode(data, format),
    [data, format]
  );
  const color = resolveColor(accentColor ?? "primary", theme.colors);
  const containerStyles: CSSProperties[] = [styles.container];
  if (style) {
    containerStyles.push(...[style].flat());
  }

  if (encoded === null) {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          ...Object.assign({}, ...containerStyles),
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            ...styles.placeholder,
            height: `${height}pt`,
            width: `${(QUIET_ZONE_MODULES * 2 + 60) * MODULE_WIDTH}pt`,
          }}
        >
          <span style={styles.placeholderText}>Invalid barcode</span>
        </div>
        {caption && <span style={styles.caption}>{caption}</span>}
      </div>
    );
  }

  const width = (encoded.modules + QUIET_ZONE_MODULES * 2) * MODULE_WIDTH;
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        ...Object.assign({}, ...containerStyles),
      }}
    >
      <svg
        style={{ height: `${height}pt`, width: `${width}pt` }}
        viewBox={`0 0 ${width} ${height}`}
      >
        {encoded.bars.map((bar) => (
          <rect
            key={`bar-${bar.x}`}
            x={(bar.x + QUIET_ZONE_MODULES) * MODULE_WIDTH}
            y={0}
            width={bar.width * MODULE_WIDTH}
            height={height}
            fill={color}
          />
        ))}
      </svg>
      {caption && <span style={styles.caption}>{caption}</span>}
    </div>
  );
};
