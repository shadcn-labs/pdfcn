import type { CSSProperties } from "react";

import { Barcode } from "@/registry/bases/takumi/components/barcode/barcode";
import { PdfImage } from "@/registry/bases/takumi/components/pdf-image/pdf-image";
import {
  Table,
  TableCell,
  TableRow,
} from "@/registry/bases/takumi/components/table/table";
import { Text } from "@/registry/bases/takumi/components/text/text";
import {
  PdfcnThemeProvider,
  usePdfcnTheme,
} from "@/registry/bases/takumi/components/theme-provider";
import { Totals } from "@/registry/bases/takumi/components/totals/totals";
import type { PdfcnTheme } from "@/registry/types/pdf-themes";

import type { ReceiptData } from "./receipt.types";

// Sample data — replace with your own props or data source
const sampleData: ReceiptData = {
  companyName: "Corner Café",
  date: "September 13, 2026, 09:42",
  fees: [{ label: "Tip", value: 2 }],
  items: [
    { name: "Flat white", qty: 2, total: 9 },
    { name: "Almond croissant", qty: 1, total: 4.5 },
    { name: "Sparkling water", qty: 1, total: 3 },
  ],
  paymentMethod: "card",
  receiptNumber: "004812",
  subtotal: 16.5,
  thankYouNote: "Thanks for visiting. See you tomorrow.",
  total: 18.5,
};

const COLUMN_WIDTH = 300;

/** Dashed rule built from small rects — renderers ignore stroke-dasharray. */
const DASH_LENGTH = 4;
const DASH_GAP = 3;

const DashedRule = ({ color, width }: { color: string; width: number }) => {
  const dashes = Math.ceil(width / (DASH_LENGTH + DASH_GAP));
  return (
    <svg
      viewBox={`0 0 ${width} ${1}`}
      style={{ height: "1pt", width: `${width}pt` }}
    >
      {Array.from({ length: dashes }, (_, i) => (
        <rect
          fill={color}
          height={1}
          key={i * (DASH_LENGTH + DASH_GAP)}
          width={DASH_LENGTH}
          x={i * (DASH_LENGTH + DASH_GAP)}
          y={0}
        />
      ))}
    </svg>
  );
};

const ReceiptContent = ({ data }: { data: ReceiptData }) => {
  const theme = usePdfcnTheme();
  const { spacing, typography } = theme.primitives;
  const styles = {
    barcodeArea: {
      alignItems: "center",
      marginTop: `${spacing[4]}pt`,
    },
    column: {
      alignSelf: "center",
      width: `${COLUMN_WIDTH}pt`,
    },
    companyName: {
      color: theme.colors.foreground,
      fontSize: `${typography.lg}pt`,
      fontWeight: "bold",
      textAlign: "center",
    },
    date: {
      color: theme.colors.mutedForeground,
      fontSize: `${typography.xs}pt`,
      marginTop: `${spacing[1]}pt`,
      textAlign: "center",
    },
    divider: {
      marginBottom: `${spacing[3]}pt`,
      marginTop: `${spacing[3]}pt`,
    },
    eyebrow: {
      color: theme.colors.mutedForeground,
      fontSize: `${typography.xs}pt`,
      letterSpacing: "2pt",
      marginBottom: `${spacing[2]}pt`,
      textAlign: "center",
      textTransform: "uppercase",
    },
    header: {
      marginBottom: `${spacing[2]}pt`,
    },
    logo: {
      alignSelf: "center",
      height: "32pt",
      marginBottom: `${spacing[2]}pt`,
    },
    thankYou: {
      color: theme.colors.mutedForeground,
      fontSize: `${typography.xs}pt`,
      marginTop: `${spacing[4]}pt`,
      textAlign: "center",
    },
  } satisfies Record<string, CSSProperties>;
  const currency = data.currency ?? "$";
  const fmt = (value: number) => `${currency}${value.toFixed(2)}`;

  const totalsItems = [
    { label: "Subtotal", value: fmt(data.subtotal) },
    ...(data.fees ?? []).map((fee) => ({
      label: fee.label,
      value: fmt(fee.value),
    })),
  ];

  return (
    <div
      style={{
        display: "flex",
        flex: 1,
        flexDirection: "column",
        padding: "24pt",
      }}
    >
      <div
        style={{ display: "flex", flexDirection: "column", ...styles.column }}
      >
        <div
          style={{ display: "flex", flexDirection: "column", ...styles.header }}
        >
          <Text noMargin style={styles.eyebrow}>
            Receipt
          </Text>
          {data.companyLogo ? (
            <PdfImage src={data.companyLogo} style={styles.logo} />
          ) : null}
          <Text noMargin style={styles.companyName}>
            {data.companyName}
          </Text>
          <Text noMargin style={styles.date}>
            {data.date}
          </Text>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            ...styles.divider,
          }}
        >
          <DashedRule color={theme.colors.border} width={COLUMN_WIDTH} />
        </div>

        <Table variant="compact">
          <TableRow header>
            <TableCell>Item</TableCell>
            <TableCell align="center" width={40}>
              Qty
            </TableCell>
            <TableCell align="right" width={64}>
              Total
            </TableCell>
          </TableRow>
          {data.items.map((item) => (
            <TableRow key={item.name}>
              <TableCell>{item.name}</TableCell>
              <TableCell align="center" width={40}>
                {`${item.qty}`}
              </TableCell>
              <TableCell align="right" width={64}>
                {fmt(item.total)}
              </TableCell>
            </TableRow>
          ))}
        </Table>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            ...styles.divider,
          }}
        >
          <DashedRule color={theme.colors.border} width={COLUMN_WIDTH} />
        </div>

        <Totals
          align="full"
          items={totalsItems}
          total={fmt(data.total)}
          totalLabel={`Paid by ${data.paymentMethod}`}
        />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            ...styles.divider,
          }}
        >
          <DashedRule color={theme.colors.border} width={COLUMN_WIDTH} />
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            ...styles.barcodeArea,
          }}
        >
          <Barcode
            caption={data.receiptNumber}
            data={data.barcodeValue ?? data.receiptNumber}
            height={36}
          />
        </div>

        {data.thankYouNote ? (
          <Text noMargin style={styles.thankYou}>
            {data.thankYouNote}
          </Text>
        ) : null}
      </div>
    </div>
  );
};

const stripUndefined = <T extends object>(obj?: T): Partial<T> =>
  Object.fromEntries(
    Object.entries((obj ?? {}) as Record<string, unknown>).filter(
      ([, value]) => value !== undefined
    )
  ) as Partial<T>;

export const ReceiptDocument = ({
  theme,
  data,
  ...props
}: {
  theme?: PdfcnTheme;
  data?: ReceiptData;
} & Partial<ReceiptData>) => {
  const callerData = { ...stripUndefined(data), ...stripUndefined(props) };
  const hasCallerData = Object.keys(callerData).length > 0;
  const hasCallerAmounts = [
    callerData.items,
    callerData.subtotal,
    callerData.total,
  ].some((value) => value !== undefined);
  // Sample fees only add up with the sample amounts, and the sample note must
  // never appear on a real receipt.
  const merged: ReceiptData = {
    ...sampleData,
    ...(hasCallerData && { thankYouNote: undefined }),
    ...(hasCallerAmounts && { fees: undefined }),
    ...callerData,
  };

  return (
    <PdfcnThemeProvider theme={theme}>
      <ReceiptContent data={merged} />
    </PdfcnThemeProvider>
  );
};
