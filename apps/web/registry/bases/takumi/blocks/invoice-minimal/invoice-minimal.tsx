import type { CSSProperties } from "react";

import { KeyValue } from "@/registry/bases/takumi/components/key-value/key-value";
import { PageFooter } from "@/registry/bases/takumi/components/page-footer/page-footer";
import { PageHeader } from "@/registry/bases/takumi/components/page-header/page-header";
import { Section } from "@/registry/bases/takumi/components/section/section";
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

import type { InvoiceMinimalData } from "./invoice-minimal.types";

// Sample data — replace with your own props or data source
const sampleData: InvoiceMinimalData = {
  billTo: {
    address: "500 Enterprise Way, Building A",
    email: "finance@enterprisecorp.io",
    name: "Enterprise Corp",
    phone: "+1 (555) 246-8135",
  },
  companyAddress: "Nagpur, IN",
  companyEmail: "hello@pdfcn.app",
  companyName: "pdfcn",
  dueDate: "March 22, 2026",
  invoiceDate: "February 20, 2026",
  invoiceNumber: "INV-2026-003",
  items: [
    { description: "Annual License Plan", quantity: 1, unitPrice: 25_000 },
    { description: "Support & Maintenance", quantity: 12, unitPrice: 1500 },
    { description: "Custom Integration", quantity: 1, unitPrice: 12_000 },
  ],
  notes:
    "Invoice for annual enterprise subscription. Please retain for your records.",
  paymentTerms: {
    dueDate: "March 22, 2026",
    gst: "GSTIN 123456789",
    method: "ACH Transfer / Check",
  },
  subtitle: "Innovative PDF Solutions",
  summary: {
    subtotal: 55_000,
    tax: 3850,
    total: 58_850,
  },
};

const InvoiceMinimalContent = ({ data }: { data: InvoiceMinimalData }) => {
  const theme = usePdfcnTheme();

  const styles = {
    infoLabel: {
      color: theme.colors.primary,
      fontSize: "8pt",
      fontWeight: "bold",
      letterSpacing: "0.8pt",
      marginBottom: "4pt",
      textTransform: "uppercase",
    },
    infoRow: {
      flexDirection: "row",
      marginBottom: `${theme.spacing.sectionGap}pt`,
    },
    invoiceStamp: {
      alignSelf: "flex-start",
      borderColor: theme.colors.primary,
      borderRadius: `${theme.primitives.borderRadius.sm}pt`,
      borderStyle: "solid",
      borderWidth: "2pt",
      paddingBottom: "8pt",
      paddingLeft: "12pt",
      paddingRight: "12pt",
      paddingTop: "8pt",
    },
    page: {
      backgroundColor: theme.colors.background,
      boxSizing: "border-box",
      minHeight: "841pt",
      padding: `${theme.spacing.page.marginTop}pt`,
      paddingBottom: `${theme.spacing.page.marginBottom}pt`,
      position: "relative",
    },
  } satisfies Record<string, CSSProperties>;

  return (
    <div style={{ display: "flex", flexDirection: "column", ...styles.page }}>
      <Section
        noWrap
        style={{
          alignItems: "flex-start",
          flexDirection: "row",
          marginBottom: `${theme.spacing.sectionGap}pt`,
        }}
      >
        <div style={{ display: "flex", flex: 1, flexDirection: "column" }}>
          <PageHeader
            variant="minimal"
            title={data.companyName}
            subtitle={`${data.companyAddress}  ·  ${data.companyEmail}`}
            marginBottom={0}
          />
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            ...styles.invoiceStamp,
          }}
        >
          <Text
            style={{
              color: theme.colors.primary,
              fontSize: "7pt",
              fontWeight: "bold",
              textAlign: "right",
            }}
            noMargin
            transform="uppercase"
          >
            Invoice
          </Text>
          <Text
            style={{
              color: theme.colors.foreground,
              fontSize: "14pt",
              fontWeight: "bold",
              textAlign: "right",
            }}
            noMargin
          >
            {data.invoiceNumber}
          </Text>
          <Text
            style={{
              color: theme.colors.mutedForeground,
              fontSize: "8pt",
              textAlign: "right",
            }}
            noMargin
          >
            {data.invoiceDate}
          </Text>
        </div>
      </Section>
      <div style={{ display: "flex", ...styles.infoRow }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            paddingRight: "20pt",
            width: "50%",
          }}
        >
          <Text style={styles.infoLabel} noMargin>
            Bill To
          </Text>
          <Text variant="sm" noMargin>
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
        <div style={{ display: "flex", flexDirection: "column", width: "50%" }}>
          <Text style={styles.infoLabel} noMargin>
            Invoice Details
          </Text>
          <KeyValue
            size="sm"
            items={[
              { key: "Due Date", value: data.dueDate },
              { key: "Payment", value: data.paymentTerms.method },
              { key: "GST", value: data.paymentTerms.gst },
            ]}
          />
        </div>
      </div>
      <Table variant="compact">
        <TableHeader>
          <TableRow header>
            <TableCell>Description</TableCell>
            <TableCell align="center">Qty</TableCell>
            <TableCell align="right">Rate</TableCell>
            <TableCell align="right">Total</TableCell>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.items.map((item, index) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: invoice items have no stable id
            <TableRow key={index}>
              <TableCell>{item.description}</TableCell>
              <TableCell align="center">{`${item.quantity}`}</TableCell>
              <TableCell align="right">{`$${item.unitPrice.toLocaleString()}`}</TableCell>
              <TableCell align="right">{`$${(item.quantity * item.unitPrice).toFixed(2)}`}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <Section noWrap style={{ flexDirection: "row", marginTop: "20pt" }}>
        <div style={{ display: "flex", flex: 1, flexDirection: "column" }} />
        <div
          style={{ display: "flex", flexDirection: "column", width: "240pt" }}
        >
          <KeyValue
            size="sm"
            dividerThickness={1}
            items={[
              {
                key: "Subtotal",
                value: `$${data.summary.subtotal.toFixed(2)}`,
              },
              { key: "Tax (7%)", value: `$${data.summary.tax.toFixed(2)}` },
              {
                key: "Balance Due",
                keyStyle: { fontSize: "12pt", fontWeight: "bold" },
                value: `$${data.summary.total.toFixed(2)}`,
                valueStyle: {
                  color: theme.colors.primary,
                  fontSize: "13pt",
                  fontWeight: "bold",
                },
              },
            ]}
            divided
          />
        </div>
      </Section>
      <PageFooter
        leftText={data.notes}
        rightText="Page 1 of 1"
        sticky
        pagePadding={25}
      />
    </div>
  );
};

export const InvoiceMinimalDocument = ({
  theme,
  data = sampleData,
}: {
  theme?: PdfcnTheme;
  data?: InvoiceMinimalData;
}) => (
  <PdfcnThemeProvider theme={theme}>
    <InvoiceMinimalContent data={data} />
  </PdfcnThemeProvider>
);
