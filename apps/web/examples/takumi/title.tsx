import { Divider } from "@/registry/bases/takumi/components/divider/divider";
import { PdfcnThemeProvider } from "@/registry/bases/takumi/components/theme-provider";
import { Title } from "@/registry/bases/takumi/components/title/title";

const DemoBody = () => (
  <div style={{ display: "flex", flexDirection: "column" }}>
    <Title eyebrow="Invoice" title="#2026-042" />
    <Divider />
    <Title
      eyebrow="Q3 2026"
      title="Quarterly business review"
      subtitle="Performance, customers and priorities for next quarter."
      accentColor="primary"
    />
    <Divider />
    <Title
      eyebrow="Certificate of completion"
      title="Priya Shah"
      subtitle="has successfully completed Advanced Data Visualisation"
      align="center"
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
