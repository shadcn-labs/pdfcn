import { Heading } from "@/registry/bases/inkoxide/components/heading/heading";
import { PdfQRCode } from "@/registry/bases/inkoxide/components/qrcode/qrcode";
import { Section } from "@/registry/bases/inkoxide/components/section/section";
import { Stack } from "@/registry/bases/inkoxide/components/stack/stack";
import { Text } from "@/registry/bases/inkoxide/components/text/text";
import { Document, Page } from "@/registry/bases/inkoxide/lib/pdf-primitives";

const DemoBody = () => (
  <Section spacing="none">
    <Heading level={1}>Invoice #12345</Heading>
    <Text>Amount Due: $500.00</Text>
    <Section>
      <Stack direction="horizontal" gap="lg" align="start">
        <PdfQRCode
          value="https://pdfcn.dev/pay/invoice-12345"
          size={100}
          caption="Scan to pay"
        />
        <PdfQRCode
          value="https://pdfcn.dev/verify/invoice-12345"
          size={80}
          caption="Verify document"
        />
      </Stack>
    </Section>
    <Text variant="sm" color="mutedForeground">
      QR codes are rendered as crisp vector graphics in the generated PDF.
    </Text>
  </Section>
);

const Demo = () => (
  <Document>
    <Page size="A4" margin={40}>
      <DemoBody />
    </Page>
  </Document>
);

export default Demo;
