import { PageFooter } from "@/registry/bases/takumi/components/page-footer/page-footer";
import { Text } from "@/registry/bases/takumi/components/text/text";
import { PdfcnThemeProvider } from "@/registry/bases/takumi/components/theme-provider";

const DemoBody = () => (
  <div style={{ display: "flex", flexDirection: "column", minHeight: "220pt" }}>
    <Text
      style={{
        color: "#555555",
        fontSize: "10pt",
        lineHeight: 1.6,
        marginBottom: "6pt",
      }}
    >
      Invoice #1042 · Acme Corp · March 2026
    </Text>
    <Text
      style={{
        color: "#555555",
        fontSize: "10pt",
        lineHeight: 1.6,
        marginBottom: "6pt",
      }}
    >
      The footer remains visually separated from the document body.
    </Text>
    <div style={{ display: "flex", flex: 1, flexDirection: "column" }} />
    <PageFooter
      leftText="© 2026 Acme Corp"
      centerText="Confidential"
      rightText="Page 1 of 1"
      variant="simple"
    />
  </div>
);

const Demo = () => (
  <div style={{ display: "flex", flexDirection: "column" }}>
    <PdfcnThemeProvider>
      <DemoBody />
    </PdfcnThemeProvider>
  </div>
);

export default Demo;
