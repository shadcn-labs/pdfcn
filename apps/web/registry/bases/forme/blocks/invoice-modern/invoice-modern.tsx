import { Document, Page, StyleSheet, View } from "@formepdf/react";

import { KeyValue } from "@/registry/bases/forme/components/key-value/key-value";
import { PageFooter } from "@/registry/bases/forme/components/page-footer/page-footer";
import { PageHeader } from "@/registry/bases/forme/components/page-header/page-header";
import { Section } from "@/registry/bases/forme/components/section/section";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "@/registry/bases/forme/components/table/table";
import { Text } from "@/registry/bases/forme/components/text/text";
import {
  PdfcnThemeProvider,
  usePdfcnTheme,
} from "@/registry/bases/forme/components/theme-provider";
import type { PdfDocumentOptions } from "@/registry/bases/forme/components/theme-provider";
import type { PdfcnTheme } from "@/registry/types/pdf-themes";

import type { InvoiceModernData } from "./invoice-modern.types";

// Sample data — replace with your own props or data source
const sampleData: InvoiceModernData = {
  billTo: {
    address: "789 Innovation Blvd, Floor 3",
    email: "billing@techstart.com",
    name: "TechStart Solutions",
    phone: "+1 (555) 987-6543",
  },
  companyAddress: "Nagpur, IN",
  companyEmail: "hello@pdfcn.app",
  companyName: "pdfcn",
  dueDate: "March 20, 2026",
  invoiceDate: "February 18, 2026",
  invoiceNumber: "INV-2026-002",
  items: [
    { description: "API Integration", quantity: 1, unitPrice: 15_000 },
    { description: "SEO", quantity: 2, unitPrice: 5500 },
    { description: "Security Audit", quantity: 1, unitPrice: 7200 },
  ],
  notes: "Payment terms: Net 30 days. Thank you for your business!",
  paymentTerms: {
    dueDate: "March 20, 2026",
    gst: "GSTIN 123456789",
    method: "Wire Transfer / Bank Account",
  },
  subtitle: "Innovative PDF Solutions",
  summary: {
    subtotal: 33_200,
    tax: 2324,
    total: 35_524,
  },
};

const InvoiceModernContent = ({ data }: { data: InvoiceModernData }) => {
  const theme = usePdfcnTheme();

  const styles = StyleSheet.create({
    dividerCol: {
      backgroundColor: theme.colors.border,
      marginRight: 12,
      width: 1,
    },
    metaCol: {
      flex: 1,
      paddingRight: 12,
    },
    metaLabel: {
      color: theme.colors.mutedForeground,
      fontSize: 8,
      fontWeight: "bold",
      letterSpacing: 0.5,
      marginBottom: 3,
      textTransform: "uppercase",
    },
    metaRow: {
      flexDirection: "row",
      marginBottom: theme.spacing.sectionGap,
    },
    metaValue: {
      color: theme.colors.foreground,
      fontSize: 9,
    },
    page: {
      backgroundColor: theme.colors.background,
    },
  });

  return (
    <Document title={`Invoice ${data.invoiceNumber}`}>
      <Page size="A4" margin={{ bottom: 25, left: 56, right: 56, top: 56 }}>
        <PageFooter
          leftText={data.notes}
          rightText="Page 1 of 1"
          sticky
          pagePadding={25}
        />
        <View style={styles.page as never}>
          <PageHeader
            variant="branded"
            title={data.companyName}
            subtitle={`${data.subtitle}  ·  ${data.companyAddress}  ·  ${data.companyEmail}`}
          />
          <View style={styles.metaRow}>
            <View style={styles.metaCol}>
              <Text style={styles.metaLabel} noMargin>
                Invoice Number
              </Text>
              <Text
                style={{
                  ...styles.metaValue,
                  fontSize: 11,
                  fontWeight: "bold",
                }}
                noMargin
              >
                {data.invoiceNumber}
              </Text>
            </View>
            <View style={styles.metaCol}>
              <Text style={styles.metaLabel} noMargin>
                Invoice Date
              </Text>
              <Text style={styles.metaValue} noMargin>
                {data.invoiceDate}
              </Text>
            </View>
            <View style={styles.metaCol}>
              <Text style={styles.metaLabel} noMargin>
                Due Date
              </Text>
              <Text style={styles.metaValue} noMargin>
                {data.dueDate}
              </Text>
            </View>
            <View style={styles.dividerCol} />
            <View style={{ flex: 2 }}>
              <Text style={styles.metaLabel} noMargin>
                Billed To
              </Text>
              <Text
                style={{ ...styles.metaValue, fontWeight: "bold" }}
                noMargin
              >
                {data.billTo.name}
              </Text>
              <Text
                style={{
                  ...styles.metaValue,
                  color: theme.colors.mutedForeground,
                }}
                noMargin
              >
                {data.billTo.address}
              </Text>
              <Text
                style={{
                  ...styles.metaValue,
                  color: theme.colors.mutedForeground,
                }}
                noMargin
              >
                {data.billTo.email}
              </Text>
              <Text
                style={{
                  ...styles.metaValue,
                  color: theme.colors.mutedForeground,
                }}
                noMargin
              >
                {data.billTo.phone}
              </Text>
            </View>
          </View>
          <Table variant="primary-header">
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
          <Section noWrap style={{ flexDirection: "row", marginTop: 16 }}>
            <View style={{ flex: 1, paddingRight: 20 }}>
              <Text style={styles.metaLabel} noMargin>
                Payment Method
              </Text>
              <Text variant="xs" noMargin>
                {data.paymentTerms.method}
              </Text>
              <Text variant="xs" noMargin color="mutedForeground">
                {data.paymentTerms.gst}
              </Text>
            </View>
            <View style={{ width: 220 }}>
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
                    key: "Total Due",
                    keyStyle: { fontSize: 12, fontWeight: "bold" },
                    value: `$${data.summary.total.toFixed(2)}`,
                    valueStyle: { fontSize: 12, fontWeight: "bold" },
                  },
                ]}
                divided
              />
            </View>
          </Section>
        </View>
      </Page>
    </Document>
  );
};

export const InvoiceModernDocument = ({
  theme,
  document,
  data = sampleData,
}: {
  theme?: PdfcnTheme;
  document?: PdfDocumentOptions;
  data?: InvoiceModernData;
}) => (
  <PdfcnThemeProvider theme={theme} document={document}>
    <InvoiceModernContent data={data} />
  </PdfcnThemeProvider>
);
