import type { CSSProperties } from "react";

import { PdfImage } from "@/registry/bases/takumi/components/pdf-image/pdf-image";
import { PdfQRCode } from "@/registry/bases/takumi/components/qrcode/qrcode";
import { Text } from "@/registry/bases/takumi/components/text/text";
import {
  PdfcnThemeProvider,
  usePdfcnTheme,
} from "@/registry/bases/takumi/components/theme-provider";
import { resolveColor } from "@/registry/bases/takumi/lib/resolve-color";
import type { PdfcnTheme } from "@/registry/types/pdf-themes";

import type {
  ShippingLabelAddress,
  ShippingLabelData,
} from "./shipping-label.types";

// Sample data — replace with your own props or data source
const sampleData: ShippingLabelData = {
  carrier: "UPS",
  dimensions: '12" x 8" x 6"',
  from: {
    address: "456 Industrial Blvd",
    city: "Los Angeles",
    country: "USA",
    name: "ACME Corporation",
    state: "CA",
    zip: "90001",
  },
  handlingLabels: ["FRAGILE", "THIS SIDE UP"],
  packageCount: 1,
  postage: "$18.40",
  serviceLevel: "Ground",
  to: {
    address: "123 Main Street, Apt 4B",
    city: "New York",
    country: "USA",
    name: "John Doe",
    phone: "(503) 555-0142",
    state: "NY",
    zip: "10001",
  },
  trackingNumber: "TRACK123456789US",
  weight: "2.5 kg",
};

// Standard 4" x 6" shipping label, expressed in PDF points (72 dpi)
const LABEL_SIZE = { height: 432, width: 288 };

const formatCityLine = (party: ShippingLabelAddress) => {
  const cityStateZip = `${party.city}, ${party.state} ${party.zip}`;
  return party.country ? `${cityStateZip}, ${party.country}` : cityStateZip;
};

const formatStreetLine = (party: ShippingLabelAddress) => party.address;

// Shared address block — same treatment for both parties (10pt, bold name)
const AddressLines = ({
  party,
}: {
  party: ShippingLabelAddress & { phone?: string };
}) => (
  <>
    <Text noMargin variant="xs" weight="bold">
      {party.name}
    </Text>
    <Text noMargin variant="xs">
      {formatStreetLine(party)}
    </Text>
    <Text noMargin variant="xs">
      {formatCityLine(party)}
    </Text>
    {party.phone && (
      <Text noMargin variant="xs" color="mutedForeground">
        {party.phone}
      </Text>
    )}
  </>
);

const ShippingLabelContent = ({ data }: { data: ShippingLabelData }) => {
  const theme = usePdfcnTheme();

  const accent = resolveColor(
    data.accentColor ?? theme.colors.primary,
    theme.colors
  );

  const detailRows = [
    ...(data.weight ? [{ key: "Weight", value: data.weight }] : []),
    ...(data.dimensions ? [{ key: "Dimensions", value: data.dimensions }] : []),
    ...(typeof data.packageCount === "number"
      ? [{ key: "Packages", value: `${data.packageCount}` }]
      : []),
    { key: "Postage", value: data.postage ?? "PAID" },
  ];

  const styles = {
    addresses: { flex: 1, flexDirection: "row" },
    badgesRow: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: "6pt",
      marginTop: "8pt",
    },
    barcodeArea: { alignItems: "center", marginTop: "10pt" },
    carrierName: { fontSize: "16pt", fontWeight: "bold" },
    fromColumn: { flex: 1, paddingLeft: "12pt" },
    handlingTag: {
      alignItems: "center",
      backgroundColor: theme.colors.foreground,
      justifyContent: "center",
      paddingBottom: "4pt",
      paddingLeft: "8pt",
      paddingRight: "8pt",
      paddingTop: "4pt",
    },
    handlingTagText: {
      color: theme.colors.background,
      fontSize: "8pt",
      fontWeight: "bold",
      letterSpacing: "1pt",
      textTransform: "uppercase",
    },
    headerRow: {
      alignItems: "center",
      flexDirection: "row",
      justifyContent: "space-between",
    },
    label: {
      borderColor: theme.colors.foreground,
      borderStyle: "solid",
      borderWidth: "2pt",
      flex: 1,
      padding: "10pt",
    },
    page: {
      backgroundColor: theme.colors.background,
      boxSizing: "border-box",
      flexDirection: "column",
      height: `${LABEL_SIZE.height}pt`,
      overflow: "hidden",
      padding: "8pt",
      width: `${LABEL_SIZE.width}pt`,
    },
    rule: {
      backgroundColor: theme.colors.foreground,
      height: "2pt",
      marginBottom: "6pt",
      marginTop: "6pt",
    },
    sectionLabel: {
      color: accent,
      fontSize: "8pt",
      fontWeight: "bold",
      letterSpacing: "1pt",
      marginBottom: "4pt",
      textTransform: "uppercase",
    },
    serviceRight: { alignItems: "flex-end" },
    shipToColumn: {
      borderRightColor: theme.colors.foreground,
      borderRightStyle: "solid",
      borderRightWidth: "2pt",
      flex: 1.4,
      paddingRight: "12pt",
    },
    table: {
      borderColor: theme.colors.foreground,
      borderStyle: "solid",
      borderWidth: "2pt",
    },
    tableKey: {
      color: theme.colors.mutedForeground,
      fontSize: "8pt",
      fontWeight: "bold",
      letterSpacing: "0.5pt",
      textTransform: "uppercase",
      width: "84pt",
    },
    tableRow: {
      alignItems: "center",
      borderBottomColor: theme.colors.border,
      borderBottomStyle: "solid",
      borderBottomWidth: "1pt",
      flexDirection: "row",
      paddingBottom: "3pt",
      paddingLeft: "8pt",
      paddingRight: "8pt",
      paddingTop: "3pt",
    },
    tableRowLast: {
      alignItems: "center",
      flexDirection: "row",
      paddingBottom: "3pt",
      paddingLeft: "8pt",
      paddingRight: "8pt",
      paddingTop: "3pt",
    },
    tableValue: { flex: 1 },
    trackingText: {
      fontWeight: "bold",
      letterSpacing: "2pt",
      marginTop: "6pt",
      textTransform: "uppercase",
    },
  } satisfies Record<string, CSSProperties>;

  return (
    <div style={{ display: "flex", ...styles.page }}>
      <div
        style={{ display: "flex", flexDirection: "column", ...styles.label }}
      >
        <div style={{ display: "flex", ...styles.headerRow }}>
          <Text noMargin style={styles.carrierName}>
            {data.carrier}
          </Text>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              ...styles.serviceRight,
            }}
          >
            <Text noMargin style={styles.sectionLabel}>
              {data.serviceLevel}
            </Text>
          </div>
        </div>

        <div
          style={{ display: "flex", flexDirection: "column", ...styles.rule }}
        />

        <div style={{ display: "flex", ...styles.addresses }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              ...styles.shipToColumn,
            }}
          >
            <Text noMargin style={styles.sectionLabel}>
              Ship To
            </Text>
            <AddressLines party={data.to} />
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              ...styles.fromColumn,
            }}
          >
            <Text noMargin style={styles.sectionLabel}>
              From
            </Text>
            <AddressLines party={data.from} />
          </div>
        </div>

        <div
          style={{ display: "flex", flexDirection: "column", ...styles.rule }}
        />

        <div
          style={{ display: "flex", flexDirection: "column", ...styles.table }}
        >
          {detailRows.map((row, index) => (
            <div
              key={row.key}
              style={{
                display: "flex",
                ...(index === detailRows.length - 1
                  ? styles.tableRowLast
                  : styles.tableRow),
              }}
            >
              <Text noMargin style={styles.tableKey}>
                {row.key}
              </Text>
              <Text noMargin style={styles.tableValue} variant="xs">
                {row.value}
              </Text>
            </div>
          ))}
        </div>

        {data.handlingLabels && data.handlingLabels.length > 0 && (
          <div style={{ display: "flex", ...styles.badgesRow }}>
            {data.handlingLabels.map((label, index) => (
              <div
                key={`${label}-${index}`}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  ...styles.handlingTag,
                }}
              >
                <Text noMargin style={styles.handlingTagText}>
                  {label}
                </Text>
              </div>
            ))}
          </div>
        )}

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            ...styles.barcodeArea,
          }}
        >
          {data.barcodeUrl ? (
            <PdfImage
              fit="contain"
              height={72}
              src={data.barcodeUrl}
              width="100%"
            />
          ) : (
            <PdfQRCode
              backgroundColor="#ffffff"
              color="#000000"
              size={80}
              value={data.trackingNumber}
            />
          )}
          <Text noMargin style={styles.trackingText} variant="xs" weight="bold">
            {data.trackingNumber}
          </Text>
        </div>
      </div>
    </div>
  );
};

export const ShippingLabelDocument = ({
  theme,
  data = sampleData,
}: {
  theme?: PdfcnTheme;
  data?: ShippingLabelData;
}) => (
  <PdfcnThemeProvider theme={theme}>
    <ShippingLabelContent data={data} />
  </PdfcnThemeProvider>
);
