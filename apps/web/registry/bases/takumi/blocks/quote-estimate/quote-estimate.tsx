import type { CSSProperties } from "react";

import { KeyValue } from "@/registry/bases/takumi/components/key-value/key-value";
import { PdfList } from "@/registry/bases/takumi/components/list/list";
import { PageFooter } from "@/registry/bases/takumi/components/page-footer/page-footer";
import { PdfImage } from "@/registry/bases/takumi/components/pdf-image/pdf-image";
import { Section } from "@/registry/bases/takumi/components/section/section";
import { PdfSignatureBlock } from "@/registry/bases/takumi/components/signature/signature";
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

import type { QuoteEstimateProps } from "./quote-estimate.types";

const sampleQuoteEstimateData: QuoteEstimateProps = {
  accentColor: "#0f4c81",
  adjustments: [{ label: "Contingency (5%)", value: 1530 }],
  client: "Maya Patel",
  companyContact: "hello@brightline.build · (555) 014-2290",
  companyName: "Brightline Builders",
  companyTagline: "Renovations and extensions",
  currency: "USD",
  date: "September 13, 2026",
  depositNote: "A 20% deposit confirms your start date.",
  phases: [
    { cost: 2100, duration: "3 days", phase: "Demolition" },
    { cost: 6400, duration: "5 days", phase: "Electrical and plumbing" },
    { cost: 18_900, duration: "8 days", phase: "Installation" },
    { cost: 3200, duration: "4 days", phase: "Finishing" },
  ],
  projectTitle: "Kitchen renovation",
  quoteNumber: "Q-3301",
  scope: [
    "Remove existing cabinets and worktops",
    "New electrical circuits for appliances",
    "Install oak cabinets and quartz worktops",
    "Tiling, painting and final clean",
  ],
  terms: "Prices include materials and labour.",
  validUntil: "October 13, 2026",
};

const createCurrencyFormatter = (currency: string) => {
  const formatter = new Intl.NumberFormat("en-US", {
    currency,
    maximumFractionDigits: 2,
    minimumFractionDigits: 0,
    style: "currency",
  });
  return (value: number) => formatter.format(value);
};

export const QuoteEstimateContent = ({
  data,
}: {
  data: QuoteEstimateProps;
}) => {
  const theme = usePdfcnTheme();
  const accent = data.accentColor ?? theme.colors.primary;
  const formatMoney = createCurrencyFormatter(data.currency ?? "USD");

  const adjustments = data.adjustments ?? [];
  const subtotal = data.phases.reduce((sum, row) => sum + row.cost, 0);
  const total = adjustments.reduce((sum, row) => sum + row.value, subtotal);

  const styles = {
    brand: {
      alignItems: "center",
      flexDirection: "row",
      gap: "10pt",
    },
    callout: {
      backgroundColor: theme.colors.muted,
      borderLeftColor: accent,
      borderLeftStyle: "solid",
      borderLeftWidth: "3pt",
      paddingBottom: "8pt",
      paddingLeft: "12pt",
      paddingRight: "12pt",
      paddingTop: "8pt",
    },
    eyebrow: {
      color: accent,
      fontSize: "9pt",
      fontWeight: "bold",
      letterSpacing: "1.2pt",
      textTransform: "uppercase",
    },
    headerRow: {
      alignItems: "flex-start",
      borderBottomColor: accent,
      borderBottomStyle: "solid",
      borderBottomWidth: "2pt",
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: "20pt",
      paddingBottom: `${theme.spacing.componentGap}pt`,
    },
    logo: {
      height: "36pt",
      margin: 0,
      width: "36pt",
    },
    page: {
      backgroundColor: theme.colors.background,
      boxSizing: "border-box",
      minHeight: "841pt",
      padding: `${theme.spacing.page.marginTop}pt`,
      paddingBottom: `${theme.spacing.page.marginBottom}pt`,
      position: "relative",
    },
    quoteInfo: {
      alignItems: "flex-end",
    },
    section: {
      marginBottom: "16pt",
    },
    sectionLabel: {
      borderBottomColor: theme.colors.border,
      borderBottomStyle: "solid",
      borderBottomWidth: "1pt",
      color: accent,
      fontSize: "9pt",
      fontWeight: "bold",
      letterSpacing: "0.6pt",
      marginBottom: "6pt",
      paddingBottom: "4pt",
      textTransform: "uppercase",
    },
    signature: {
      marginTop: "20pt",
    },
    titleBlock: {
      marginBottom: "16pt",
    },
    totalsBox: {
      width: "240pt",
    },
    totalsRow: {
      flexDirection: "row",
      justifyContent: "flex-end",
      marginTop: "8pt",
    },
  } satisfies Record<string, CSSProperties>;

  return (
    <div style={{ display: "flex", flexDirection: "column", ...styles.page }}>
      <div style={{ display: "flex", ...styles.headerRow }}>
        <div style={{ display: "flex", ...styles.brand }}>
          {data.companyLogo && (
            <PdfImage
              fit="contain"
              src={data.companyLogo}
              style={styles.logo}
            />
          )}
          <div style={{ display: "flex", flexDirection: "column" }}>
            <Text variant="xl" weight="bold" noMargin>
              {data.companyName}
            </Text>
            {data.companyTagline && (
              <Text variant="sm" color="mutedForeground" noMargin>
                {data.companyTagline}
              </Text>
            )}
            {data.companyContact && (
              <Text variant="xs" color="mutedForeground" noMargin>
                {data.companyContact}
              </Text>
            )}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            ...styles.quoteInfo,
          }}
        >
          <Text style={styles.eyebrow} noMargin>
            Quote
          </Text>
          <Text variant="lg" weight="bold" noMargin>
            {data.quoteNumber}
          </Text>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          ...styles.titleBlock,
        }}
      >
        <Text variant="2xl" weight="bold" noMargin>
          {data.projectTitle}
        </Text>
        <Text variant="sm" color="mutedForeground" noMargin>
          {`Prepared for ${data.client} on ${data.date}`}
        </Text>
      </div>

      <Section noWrap spacing="none" style={styles.section}>
        <Text style={styles.sectionLabel} noMargin>
          Scope of work
        </Text>
        <PdfList gap="xs" items={data.scope.map((text) => ({ text }))} />
      </Section>

      <Section noWrap spacing="none" style={styles.section}>
        <Text style={styles.sectionLabel} noMargin>
          Pricing
        </Text>
        <Table variant="compact">
          <TableHeader>
            <TableRow header>
              <TableCell>Phase</TableCell>
              <TableCell align="center">Duration</TableCell>
              <TableCell align="right">Cost</TableCell>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.phases.map((row) => (
              <TableRow key={row.phase}>
                <TableCell>{row.phase}</TableCell>
                <TableCell align="center">{row.duration}</TableCell>
                <TableCell align="right">{formatMoney(row.cost)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <div style={{ display: "flex", ...styles.totalsRow }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              ...styles.totalsBox,
            }}
          >
            <KeyValue
              size="sm"
              dividerThickness={1}
              items={[
                { key: "Subtotal", value: formatMoney(subtotal) },
                ...adjustments.map((row) => ({
                  key: row.label,
                  value: formatMoney(row.value),
                })),
                {
                  key: "Estimated total",
                  keyStyle: {
                    color: theme.colors.foreground,
                    fontSize: "13pt",
                    fontWeight: "bold",
                  },
                  value: formatMoney(total),
                  valueStyle: {
                    color: accent,
                    fontSize: "14pt",
                    fontWeight: "bold",
                  },
                },
              ]}
              divided
            />
          </div>
        </div>
      </Section>

      <div
        style={{ display: "flex", flexDirection: "column", ...styles.callout }}
      >
        <Text variant="sm" weight="semibold" noMargin>
          {`Valid until ${data.validUntil}`}
        </Text>
        {data.terms && (
          <Text variant="xs" color="mutedForeground" noMargin>
            {data.terms}
          </Text>
        )}
        {data.depositNote && (
          <Text variant="xs" color="mutedForeground" noMargin>
            {data.depositNote}
          </Text>
        )}
      </div>

      <PdfSignatureBlock
        style={styles.signature}
        variant="double"
        signers={[
          { date: "Date:", label: "Contractor", name: data.companyName },
          { date: "Date:", label: "Client", name: data.client },
        ]}
      />

      <PageFooter
        leftText={`${data.quoteNumber} · Valid until ${data.validUntil}`}
        rightText={data.companyContact}
        sticky
        pagePadding={25}
      />
    </div>
  );
};

export const QuoteEstimateDocument = ({
  theme,
  data = sampleQuoteEstimateData,
}: {
  theme?: PdfcnTheme;
  data?: QuoteEstimateProps;
}) => (
  <PdfcnThemeProvider theme={theme}>
    <QuoteEstimateContent data={data} />
  </PdfcnThemeProvider>
);

export { QuoteEstimateDocument as QuoteEstimate };
