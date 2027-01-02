import { Barcode } from "@/registry/bases/inkoxide/components/barcode/barcode";
import { PdfImage } from "@/registry/bases/inkoxide/components/pdf-image/pdf-image";
import {
  Table,
  TableCell,
  TableRow,
} from "@/registry/bases/inkoxide/components/table/table";
import { Text } from "@/registry/bases/inkoxide/components/text/text";
import {
  PdfcnThemeProvider,
  usePdfcnTheme,
} from "@/registry/bases/inkoxide/components/theme-provider";
import { Totals } from "@/registry/bases/inkoxide/components/totals/totals";
import {
  Document,
  Page,
  StyleSheet,
  View,
} from "@/registry/bases/inkoxide/lib/pdf-primitives";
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

/** A5 portrait — compact half-page receipt. */
const RECEIPT_SIZE = { height: 595, width: 420 };
const COLUMN_WIDTH = 300;
const PAGE_MARGIN = 24;

const DashedRule = ({ color, width }: { color: string; width: number }) => (
  <View
    style={{
      borderTopColor: color,
      borderTopStyle: "dashed",
      borderTopWidth: 1,
      width,
    }}
  />
);

const ReceiptContent = ({ data }: { data: ReceiptData }) => {
  const theme = usePdfcnTheme();
  const { spacing, typography } = theme.primitives;
  const styles = StyleSheet.create({
    barcodeArea: {
      alignItems: "center",
      marginTop: spacing[4],
    },
    column: {
      alignSelf: "center",
      width: COLUMN_WIDTH,
    },
    companyName: {
      color: theme.colors.foreground,
      fontSize: typography.lg,
      fontWeight: "bold",
      textAlign: "center",
    },
    date: {
      color: theme.colors.mutedForeground,
      fontSize: typography.xs,
      marginTop: spacing[1],
      textAlign: "center",
    },
    divider: {
      marginVertical: spacing[3],
    },
    eyebrow: {
      color: theme.colors.mutedForeground,
      fontSize: typography.xs,
      letterSpacing: 2,
      marginBottom: spacing[2],
      textAlign: "center",
      textTransform: "uppercase",
    },
    header: {
      marginBottom: spacing[2],
    },
    logo: {
      alignSelf: "center",
      height: 32,
      marginBottom: spacing[2],
    },
    thankYou: {
      color: theme.colors.mutedForeground,
      fontSize: typography.xs,
      marginTop: spacing[4],
      textAlign: "center",
    },
  });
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
    <Document title={`Receipt ${data.receiptNumber}`}>
      <Page margin={PAGE_MARGIN} size={RECEIPT_SIZE}>
        <View style={styles.column}>
          <View style={styles.header}>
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
          </View>

          <View style={styles.divider}>
            <DashedRule color={theme.colors.border} width={COLUMN_WIDTH} />
          </View>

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

          <View style={styles.divider}>
            <DashedRule color={theme.colors.border} width={COLUMN_WIDTH} />
          </View>

          <Totals
            align="full"
            items={totalsItems}
            total={fmt(data.total)}
            totalLabel={`Paid by ${data.paymentMethod}`}
          />

          <View style={styles.divider}>
            <DashedRule color={theme.colors.border} width={COLUMN_WIDTH} />
          </View>

          <View style={styles.barcodeArea}>
            <Barcode
              caption={data.receiptNumber}
              data={data.barcodeValue ?? data.receiptNumber}
              height={36}
            />
          </View>

          {data.thankYouNote ? (
            <Text noMargin style={styles.thankYou}>
              {data.thankYouNote}
            </Text>
          ) : null}
        </View>
      </Page>
    </Document>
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
