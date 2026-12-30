import type { CSSProperties } from "react";

import { PdfImage } from "@/registry/bases/takumi/components/pdf-image/pdf-image";
import { Section } from "@/registry/bases/takumi/components/section/section";
import { Text } from "@/registry/bases/takumi/components/text/text";
import {
  PdfcnThemeProvider,
  usePdfcnTheme,
} from "@/registry/bases/takumi/components/theme-provider";
import type { PdfcnTheme } from "@/registry/types/pdf-themes";

import type { GiftCertificateData } from "./gift-certificate.types";

// Sample data — replace with your own props or data source
const sampleData: GiftCertificateData = {
  accentColor: "#000000",
  amount: 50,
  certificateCode: "PDFCN-GC-2026-00891",
  companyLogo: "/favicon.png",
  companyName: "pdfcn",
  currency: "USD",
  expiryDate: "March 31, 2027",
  message: "Happy Birthday! Enjoy a coffee on us.",
  recipientName: "Sarah",
  redemptionInstructions: "Present this certificate at any pdfcn location.",
  senderName: "Mom & Dad",
  terms: "No cash value. Non-refundable. One use per visit.",
};

const GiftCertificateContent = ({ data }: { data: GiftCertificateData }) => {
  const theme = usePdfcnTheme();
  const accentColor = data.accentColor || "#000000";
  const currencySymbol = data.currency === "USD" ? "$" : data.currency || "$";

  const styles = {
    amount: {
      color: accentColor,
      fontSize: "36pt",
      fontWeight: "bold",
    },
    amountContainer: {
      alignItems: "center",
      backgroundColor: theme.colors.muted,
      borderColor: accentColor,
      borderRadius: `${theme.primitives.borderRadius.md}pt`,
      borderStyle: "solid",
      borderWidth: "2pt",
      marginBottom: "10pt",
      marginTop: "10pt",
      paddingBottom: "12pt",
      paddingLeft: "20pt",
      paddingRight: "20pt",
      paddingTop: "12pt",
    },
    code: {
      color: theme.colors.foreground,
      fontFamily: "Courier",
      fontSize: "13pt",
      fontWeight: "bold",
      letterSpacing: "1.2pt",
    },
    codeBox: {
      alignItems: "center",
      backgroundColor: theme.colors.background,
      borderColor: theme.colors.border,
      borderRadius: `${theme.primitives.borderRadius.sm}pt`,
      borderStyle: "solid",
      borderWidth: "1pt",
      marginBottom: "8pt",
      marginTop: "8pt",
      paddingBottom: "8pt",
      paddingLeft: "14pt",
      paddingRight: "14pt",
      paddingTop: "8pt",
    },
    decorativeBorder: {
      borderColor: accentColor,
      borderRadius: `${theme.primitives.borderRadius.lg}pt`,
      borderStyle: "solid",
      borderWidth: "3pt",
      padding: "16pt",
      position: "relative",
    },
    fieldLabel: {
      color: theme.colors.mutedForeground,
      fontSize: "9pt",
      fontWeight: "bold",
      letterSpacing: "1pt",
      marginBottom: "4pt",
      textTransform: "uppercase",
    },
    fieldValue: {
      color: theme.colors.foreground,
      fontSize: "14pt",
      fontWeight: 500,
    },
    header: {
      alignItems: "center",
      marginBottom: "8pt",
    },
    innerBorder: {
      borderColor: accentColor,
      borderRadius: `${theme.primitives.borderRadius.md}pt`,
      borderStyle: "dashed",
      borderWidth: "1pt",
      padding: "18pt",
    },
    instructionsBox: {
      marginTop: "8pt",
    },
    logo: {
      height: "28pt",
      marginBottom: "6pt",
      width: "28pt",
    },
    messageBox: {
      backgroundColor: theme.colors.muted,
      borderRadius: `${theme.primitives.borderRadius.sm}pt`,
      marginBottom: "8pt",
      marginTop: "8pt",
      padding: "10pt",
    },
    page: {
      backgroundColor: theme.colors.background,
      boxSizing: "border-box",
      minHeight: "595pt",
      padding: "24pt",
      paddingBottom: "24pt",
      position: "relative",
    },
    termsText: {
      color: theme.colors.mutedForeground,
      fontSize: "8pt",
      lineHeight: 1.4,
      textAlign: "center",
    },
    title: {
      color: accentColor,
      fontSize: "22pt",
      fontWeight: "bold",
      letterSpacing: "2pt",
      textAlign: "center",
      textTransform: "uppercase",
    },
  } satisfies Record<string, CSSProperties>;

  return (
    <div style={{ display: "flex", flexDirection: "column", ...styles.page }}>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          ...styles.decorativeBorder,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            ...styles.innerBorder,
          }}
        >
          <Section noWrap style={styles.header}>
            {data.companyLogo && (
              <PdfImage
                src={data.companyLogo ?? "/favicon.png"}
                style={styles.logo}
              />
            )}
            <Text style={styles.title} noMargin>
              Gift Certificate
            </Text>
            {data.companyName && (
              <Text
                style={{
                  color: theme.colors.foreground,
                  fontSize: "13pt",
                  fontWeight: 500,
                  marginTop: "4pt",
                  textAlign: "center",
                }}
                noMargin
              >
                {data.companyName}
              </Text>
            )}
          </Section>

          <Section noWrap style={styles.amountContainer}>
            <Text style={styles.amount} noMargin>
              {currencySymbol}
              {data.amount.toFixed(2)}
            </Text>
          </Section>

          <Section
            noWrap
            style={{
              flexDirection: "row",
              gap: "28pt",
              marginBottom: "8pt",
            }}
          >
            <div style={{ display: "flex", flex: 1, flexDirection: "column" }}>
              <Text style={styles.fieldLabel} noMargin>
                To
              </Text>
              <Text style={styles.fieldValue} noMargin>
                {data.recipientName}
              </Text>
            </div>
            <div style={{ display: "flex", flex: 1, flexDirection: "column" }}>
              <Text style={styles.fieldLabel} noMargin>
                From
              </Text>
              <Text style={styles.fieldValue} noMargin>
                {data.senderName}
              </Text>
            </div>
          </Section>

          {data.message && (
            <Section noWrap style={styles.messageBox}>
              <Text
                style={{
                  color: theme.colors.foreground,
                  fontSize: "10pt",
                  fontStyle: "italic",
                  lineHeight: 1.4,
                  textAlign: "center",
                }}
                noMargin
              >
                "{data.message}"
              </Text>
            </Section>
          )}

          <Section noWrap style={styles.codeBox}>
            <Text style={styles.fieldLabel} noMargin>
              Certificate Code
            </Text>
            <Text style={styles.code} noMargin>
              {data.certificateCode}
            </Text>
          </Section>

          <Section
            noWrap
            style={{
              alignItems: "center",
              marginBottom: "8pt",
            }}
          >
            <Text style={styles.fieldLabel} noMargin>
              Valid Until
            </Text>
            <Text
              style={{
                color: accentColor,
                fontSize: "12pt",
                fontWeight: "bold",
              }}
              noMargin
            >
              {data.expiryDate}
            </Text>
          </Section>

          {data.redemptionInstructions && (
            <Section noWrap style={styles.instructionsBox}>
              <Text
                style={{
                  color: theme.colors.foreground,
                  fontSize: "9pt",
                  lineHeight: 1.3,
                  textAlign: "center",
                }}
                noMargin
              >
                {data.redemptionInstructions}
              </Text>
            </Section>
          )}

          {data.terms && (
            <Section
              noWrap
              style={{
                marginTop: "10pt",
              }}
            >
              <Text style={styles.termsText} noMargin>
                {data.terms}
              </Text>
            </Section>
          )}
        </div>
      </div>
    </div>
  );
};

export const GiftCertificateDocument = ({
  theme,
  data = sampleData,
}: {
  theme?: PdfcnTheme;
  data?: GiftCertificateData;
}) => (
  <PdfcnThemeProvider theme={theme}>
    <GiftCertificateContent data={data} />
  </PdfcnThemeProvider>
);
