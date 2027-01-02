import { PdfSignatureBlock } from "@/registry/bases/inkoxide/components/signature/signature";
import { Document, Page } from "@/registry/bases/inkoxide/lib/pdf-primitives";

const DemoBody = () => (
  <PdfSignatureBlock
    variant="single"
    label="Authorized By"
    name="John Doe"
    title="CEO, Acme Corp"
    date="15 February 2026"
  />
);

const Demo = () => (
  <Document>
    <Page size="A4" margin={40}>
      <DemoBody />
    </Page>
  </Document>
);

export default Demo;
