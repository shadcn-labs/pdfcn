import type { CSSProperties } from "react";

import { KeyValue } from "@/registry/bases/takumi/components/key-value/key-value";
import { PageFooter } from "@/registry/bases/takumi/components/page-footer/page-footer";
import { PageHeader } from "@/registry/bases/takumi/components/page-header/page-header";
import { PdfImage } from "@/registry/bases/takumi/components/pdf-image/pdf-image";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "@/registry/bases/takumi/components/table/table";
import { Text } from "@/registry/bases/takumi/components/text/text";
import {
  PdfcnThemeProvider,
  usePdfcnTheme,
} from "@/registry/bases/takumi/components/theme-provider";
import type { PdfcnTheme } from "@/registry/types/pdf-themes";

import type { InvoiceCorporateData } from "./invoice-corporate.types";

const sampleData: InvoiceCorporateData = {
  billTo: {
    address: "100 Corporate Plaza, Tower B",
    email: "accounts@globalindustries.com",
    name: "Global Industries Ltd.",
    phone: "+1 (555) 888-9999",
  },
  companyAddress: "Nagpur, IN",
  companyEmail: "hello@pdfcn.app",
  companyName: "pdfcn",
  dueDate: "March 24, 2026",
  invoiceDate: "February 22, 2026",
  invoiceNumber: "INV-2026-004",
  items: [
    {
      description: "Enterprise Software License",
      quantity: 5,
      unitPrice: 4500,
    },
    { description: "Implementation Services", quantity: 1, unitPrice: 18_000 },
    {
      description: "Training Workshop (per session)",
      quantity: 3,
      unitPrice: 2500,
    },
    { description: "Annual Support Package", quantity: 1, unitPrice: 8500 },
  ],
  logo: "/favicon.png",
  notes:
    "Corporate billing – Net 30 terms apply. For inquiries, contact accounts@pdfcn.app",
  paymentTerms: {
    dueDate: "March 24, 2026",
    gst: "GSTIN 987654321",
    method: "Wire Transfer / Corporate Account",
  },
  subtitle: "Innovative PDF Solutions",
  summary: {
    subtotal: 56_500,
    tax: 4520,
    total: 61_020,
  },
};

const InvoiceCorporateContent = ({ data }: { data: InvoiceCorporateData }) => {
  const theme = usePdfcnTheme();

  const styles = {
    infoColumn: {
      flex: 1,
    },
    infoGrid: {
      flexDirection: "row",
      gap: "24pt",
      marginBottom: `${theme.spacing.sectionGap}pt`,
    },
    infoLabel: {
      color: theme.colors.mutedForeground,
      fontSize: "9pt",
      fontWeight: "bold",
      letterSpacing: "0.6pt",
      marginBottom: "6pt",
      textTransform: "uppercase",
    },
    page: {
      backgroundColor: theme.colors.background,
      boxSizing: "border-box",
      minHeight: "841pt",
      padding: `${theme.spacing.page.marginTop}pt`,
      paddingBottom: `${theme.spacing.page.marginBottom}pt`,
      position: "relative",
    },
    summaryCard: {
      backgroundColor: theme.colors.muted,
      borderRadius: `${theme.primitives.borderRadius.md}pt`,
      marginTop: "20pt",
      padding: "16pt",
    },
    summaryRow: {
      flexDirection: "row",
      justifyContent: "flex-end",
    },
  } satisfies Record<string, CSSProperties>;

  return (
    <div style={{ display: "flex", flexDirection: "column", ...styles.page }}>
      <PageHeader
        variant="logo-right"
        logo={
          <PdfImage
            src={data.logo ?? "/favicon.png"}
            width={56}
            height={56}
            style={{ margin: 0 }}
          />
        }
        title={data.companyName}
        subtitle={`${data.subtitle}  ·  ${data.companyAddress}`}
        style={{ marginBottom: `${theme.spacing.sectionGap}pt` }}
      />
      <div style={{ display: "flex", ...styles.infoGrid }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            ...styles.infoColumn,
          }}
        >
          <Text style={styles.infoLabel} noMargin>
            Invoice Details
          </Text>
          <KeyValue
            size="sm"
            items={[
              { key: "Invoice #", value: data.invoiceNumber },
              { key: "Issue Date", value: data.invoiceDate },
              { key: "Due Date", value: data.dueDate },
              { key: "Payment", value: data.paymentTerms.method },
            ]}
          />
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            ...styles.infoColumn,
          }}
        >
          <Text style={styles.infoLabel} noMargin>
            Bill To
          </Text>
          <Text variant="sm" weight="semibold" noMargin>
            {data.billTo.name}
          </Text>
          <Text variant="xs" noMargin color="mutedForeground">
            {data.billTo.address}
          </Text>
          <Text variant="xs" noMargin color="mutedForeground">
            {data.billTo.email}
          </Text>
          <Text variant="xs" noMargin color="mutedForeground">
            {data.billTo.phone}
          </Text>
        </div>
      </div>
      <Table variant="bordered">
        <TableHeader>
          <TableRow header>
            <TableCell>Description</TableCell>
            <TableCell align="center">Qty</TableCell>
            <TableCell align="right">Unit Price</TableCell>
            <TableCell align="right">Amount</TableCell>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.items.map((item, index) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: static PDF list, no reordering
            <TableRow key={index}>
              <TableCell>{item.description}</TableCell>
              <TableCell align="center">{`${item.quantity}`}</TableCell>
              <TableCell align="right">{`$${item.unitPrice.toLocaleString()}`}</TableCell>
              <TableCell align="right">{`$${(item.quantity * item.unitPrice).toLocaleString()}`}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          ...styles.summaryCard,
        }}
      >
        <div style={{ display: "flex", ...styles.summaryRow }}>
          <div
            style={{ display: "flex", flexDirection: "column", width: "260pt" }}
          >
            <KeyValue
              size="md"
              dividerThickness={1}
              dividerColor="border"
              items={[
                {
                  key: "Subtotal",
                  value: `$${data.summary.subtotal.toLocaleString()}`,
                },
                { key: "Tax (8%)", value: `$${data.summary.tax.toFixed(2)}` },
                {
                  key: "Total Due",
                  keyStyle: { fontSize: "13pt", fontWeight: "bold" },
                  value: `$${data.summary.total.toFixed(2)}`,
                  valueStyle: {
                    color: theme.colors.primary,
                    fontSize: "14pt",
                    fontWeight: "bold",
                  },
                },
              ]}
              divided
            />
          </div>
        </div>
      </div>
      <PageFooter
        leftText={data.notes}
        rightText="Page 1 of 1"
        sticky
        pagePadding={25}
      />
    </div>
  );
};

export const InvoiceCorporateDocument = ({
  theme,
  data = sampleData,
}: {
  theme?: PdfcnTheme;
  data?: InvoiceCorporateData;
}) => (
  <PdfcnThemeProvider theme={theme}>
    <InvoiceCorporateContent data={data} />
  </PdfcnThemeProvider>
);
