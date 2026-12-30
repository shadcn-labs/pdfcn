import { Section } from "@/registry/bases/bloodpdf/components/section/section";
import { Text } from "@/registry/bases/bloodpdf/components/text/text";
import { PdfcnThemeProvider } from "@/registry/bases/bloodpdf/components/theme-provider";
import { Document, Page } from "@/registry/bases/bloodpdf/lib/pdf-primitives";

const DemoBody = () => (
  <Section spacing="none">
    <Text>
      Default body text for paragraphs, descriptions, and document content.
    </Text>
    <Text variant="xs" color="mutedForeground">
      Caption text for metadata and supporting details.
    </Text>
    <Text variant="lg">Lead paragraph with a larger typographic scale.</Text>
  </Section>
);

const Demo = () => (
  <Document>
    <Page size="A4">
      <PdfcnThemeProvider>
        <DemoBody />
      </PdfcnThemeProvider>
    </Page>
  </Document>
);

export default Demo;
