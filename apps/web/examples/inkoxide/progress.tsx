import { PdfProgress } from "@/registry/bases/inkoxide/components/progress/progress";
import { Document, Page } from "@/registry/bases/inkoxide/lib/pdf-primitives";

const DemoBody = () => (
  <PdfProgress
    items={[
      { label: "Self-serve onboarding", value: 70 },
      { label: "SOC 2 Type II", value: 45 },
      { label: "Mobile app beta", value: 20 },
    ]}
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
