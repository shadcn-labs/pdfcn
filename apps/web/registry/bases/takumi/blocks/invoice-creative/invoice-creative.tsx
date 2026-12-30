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

import type { InvoiceCreativeData } from "./invoice-creative.types";

const sampleData: InvoiceCreativeData = {
  billTo: {
    address: "250 Design District, Loft 5",
    email: "studio@creativeagency.co",
    name: "Creative Agency Co.",
    phone: "+1 (555) 321-7654",
  },
  companyAddress: "Nagpur, IN · hello@pdfcn.app",
  companyName: "pdfcn",
  dueDate: "March 26, 2026",
  invoiceDate: "February 24, 2026",
  invoiceNumber: "INV-2026-005",
  items: [
    { description: "Brand Identity Design", quantity: 1, unitPrice: 8500 },
    {
      description: "Marketing Collateral Package",
      quantity: 1,
      unitPrice: 4200,
    },
    {
      description: "Social Media Assets (per set)",
      quantity: 4,
      unitPrice: 750,
    },
    { description: "Motion Graphics (30s)", quantity: 2, unitPrice: 3500 },
  ],
  notes:
    "Creative work is protected under copyright. Full usage rights transfer upon payment.",
  paymentTerms: {
    dueDate: "March 26, 2026",
    gst: "GSTIN 456789123",
    method: "Credit Card / PayPal / Stripe",
  },
  subtitle: "Innovative PDF Solutions",
  summary: {
    subtotal: 22_700,
    tax: 1475.5,
    total: 24_175.5,
  },
};

const InvoiceCreativeContent = ({ data }: { data: InvoiceCreativeData }) => {
  const theme = usePdfcnTheme();

  const styles = {
    accentBlock: {
      backgroundColor: theme.colors.muted,
      borderLeftColor: theme.colors.accent,
      borderLeftStyle: "solid",
      borderLeftWidth: "4pt",
      marginBottom: `${theme.spacing.sectionGap}pt`,
      paddingBottom: "10pt",
      paddingLeft: "14pt",
      paddingTop: "10pt",
    },
    badgeLabel: {
      color: theme.colors.primaryForeground,
      fontSize: "8pt",
      fontWeight: "bold",
      letterSpacing: "1.2pt",
      marginBottom: "2pt",
      textTransform: "uppercase",
    },
    badgeNumber: {
      color: theme.colors.primaryForeground,
      fontSize: "16pt",
      fontWeight: "bold",
    },
    heroSection: {
      alignItems: "center",
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: `${theme.spacing.sectionGap}pt`,
    },
    infoColumn: {
      flex: 1,
    },
    infoGrid: {
      flexDirection: "row",
      gap: "32pt",
    },
    invoiceBadge: {
      alignItems: "center",
      backgroundColor: theme.colors.primary,
      borderRadius: `${theme.primitives.borderRadius.md}pt`,
      paddingBottom: "14pt",
      paddingLeft: "20pt",
      paddingRight: "20pt",
      paddingTop: "14pt",
    },
    page: {
      backgroundColor: theme.colors.background,
      boxSizing: "border-box",
      minHeight: "841pt",
      padding: `${theme.spacing.page.marginTop}pt`,
      paddingBottom: `${theme.spacing.page.marginBottom}pt`,
      position: "relative",
    },
    sectionLabel: {
      color: theme.colors.accent,
      fontSize: "8pt",
      fontWeight: "bold",
      letterSpacing: "0.8pt",
      marginBottom: "6pt",
      textTransform: "uppercase",
    },
    summaryLeft: {
      flex: 1,
      paddingRight: "20pt",
    },
    summaryRight: {
      backgroundColor: theme.colors.muted,
      borderRadius: `${theme.primitives.borderRadius.sm}pt`,
      padding: "14pt",
      width: "240pt",
    },
    summarySection: {
      flexDirection: "row",
      marginTop: "24pt",
    },
  } satisfies Record<string, CSSProperties>;

  return (
    <div style={{ display: "flex", flexDirection: "column", ...styles.page }}>
      <div style={{ display: "flex", ...styles.heroSection }}>
        <div style={{ display: "flex", flex: 1, flexDirection: "column" }}>
          <PageHeader
            variant="centered"
            title={data.companyName}
            subtitle={`${data.subtitle}  ·  ${data.companyAddress}`}
            marginBottom={0}
          />
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            ...styles.invoiceBadge,
          }}
        >
          <Text style={styles.badgeLabel} noMargin>
            Invoice
          </Text>
          <Text style={styles.badgeNumber} noMargin>
            {data.invoiceNumber}
          </Text>
        </div>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          ...styles.accentBlock,
        }}
      >
        <div style={{ display: "flex", ...styles.infoGrid }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              ...styles.infoColumn,
            }}
          >
            <Text style={styles.sectionLabel} noMargin>
              Billed To
            </Text>
            <Text variant="sm" weight="semibold" noMargin>
              {data.billTo.name}
            </Text>
            <Text variant="xs" noMargin color="mutedForeground">
              {data.billTo.address}
            </Text>
            <Text variant="xs" noMargin color="mutedForeground">
              {data.billTo.email} · {data.billTo.phone}
            </Text>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              ...styles.infoColumn,
            }}
          >
            <Text style={styles.sectionLabel} noMargin>
              Invoice Info
            </Text>
            <KeyValue
              size="sm"
              items={[
                { key: "Issue Date", value: data.invoiceDate },
                { key: "Due Date", value: data.dueDate },
                { key: "Payment", value: data.paymentTerms.method },
              ]}
            />
          </div>
        </div>
      </div>
      <Table variant="striped" zebraStripe>
        <TableHeader>
          <TableRow header>
            <TableCell>Deliverable</TableCell>
            <TableCell align="center">Qty</TableCell>
            <TableCell align="right">Rate</TableCell>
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
      <Section noWrap style={styles.summarySection}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            ...styles.summaryLeft,
          }}
        >
          <Text style={styles.sectionLabel} noMargin>
            Notes & Terms
          </Text>
          <Text variant="xs" color="mutedForeground">
            {data.notes}
          </Text>
          <Text
            variant="xs"
            color="mutedForeground"
            style={{ marginTop: "4pt" }}
          >
            GST: {data.paymentTerms.gst}
          </Text>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            ...styles.summaryRight,
          }}
        >
          <KeyValue
            size="sm"
            dividerThickness={1}
            items={[
              {
                key: "Subtotal",
                value: `$${data.summary.subtotal.toLocaleString()}`,
              },
              { key: "Tax (6.5%)", value: `$${data.summary.tax.toFixed(2)}` },
              {
                key: "Total",
                keyStyle: { fontSize: "13pt", fontWeight: "bold" },
                value: `$${data.summary.total.toFixed(2)}`,
                valueStyle: {
                  color: theme.colors.accent,
                  fontSize: "14pt",
                  fontWeight: "bold",
                },
              },
            ]}
            divided
          />
        </div>
      </Section>
      <PageFooter
        variant="centered"
        centerText="Thank you for choosing us for your creative needs!"
        sticky
        pagePadding={25}
      />
    </div>
  );
};

export const InvoiceCreativeDocument = ({
  theme,
  data = sampleData,
}: {
  theme?: PdfcnTheme;
  data?: InvoiceCreativeData;
}) => (
  <PdfcnThemeProvider theme={theme}>
    <InvoiceCreativeContent data={data} />
  </PdfcnThemeProvider>
);
