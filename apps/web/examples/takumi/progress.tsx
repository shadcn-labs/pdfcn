import { PdfProgress } from "@/registry/bases/takumi/components/progress/progress";
import { PdfcnThemeProvider } from "@/registry/bases/takumi/components/theme-provider";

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
  <div style={{ display: "flex", flexDirection: "column" }}>
    <PdfcnThemeProvider>
      <DemoBody />
    </PdfcnThemeProvider>
  </div>
);

export default Demo;
