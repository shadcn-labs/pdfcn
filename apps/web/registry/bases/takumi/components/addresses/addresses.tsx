import type React from "react";
import type { CSSProperties } from "react";

import {
  usePdfcnTheme,
  useSafeMemo,
} from "@/registry/bases/takumi/components/theme-provider";

import { createAddressesStyles } from "./addresses.styles";
import type { AddressesProps } from "./addresses.types";

type Styles = ReturnType<typeof createAddressesStyles>;

const splitLines = (address: string): string[] => address.split(/\r?\n/);

const renderAddressColumn = (
  label: string,
  address: string,
  accent: string,
  styles: Styles,
  columnKey: string,
  columnStyle?: CSSProperties
): React.ReactElement => (
  <div
    key={columnKey}
    style={{
      ...styles.column,
      ...columnStyle,
    }}
  >
    <span style={{ ...styles.label, color: accent }}>
      {label.toUpperCase()}
    </span>
    <div style={{ display: "flex", flexDirection: "column" }}>
      {splitLines(address).map((line, index) => (
        <span
          key={
            line
              ? `${columnKey}-line-${index}-${line}`
              : `${columnKey}-blank-${index}`
          }
          style={styles.addressText}
        >
          {line}
        </span>
      ))}
    </div>
  </div>
);

export const PdfAddresses = ({
  from,
  to,
  fromLabel = "From",
  toLabel = "Bill to",
  accentColor,
  style,
}: AddressesProps) => {
  const theme = usePdfcnTheme();
  const styles = useSafeMemo(() => createAddressesStyles(theme), [theme]);
  const accent = accentColor ?? theme.colors.primary;

  const containerStyles: CSSProperties[] = [styles.container];
  if (style) {
    containerStyles.push(style);
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        ...Object.assign({}, ...containerStyles),
      }}
    >
      {renderAddressColumn(fromLabel, from, accent, styles, "from")}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          ...styles.columnGap,
        }}
      />
      {renderAddressColumn(toLabel, to, accent, styles, "to")}
    </div>
  );
};
