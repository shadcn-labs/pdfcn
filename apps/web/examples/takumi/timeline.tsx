import { PdfcnThemeProvider } from "@/registry/bases/takumi/components/theme-provider";
import { Timeline } from "@/registry/bases/takumi/components/timeline/timeline";

const DemoBody = () => (
  <Timeline
    items={[
      {
        body: "Goals and scope agreed with all stakeholders.",
        date: "Mar 2026",
        title: "Kick-off",
      },
      {
        body: "Component API reviewed; design tokens finalized.",
        date: "Apr 2026",
        title: "Design sign-off",
      },
      {
        body: "Takumi base shipped; Forme base in progress.",
        date: "May 2026",
        title: "Implementation",
      },
      {
        date: "Jun 2026",
        title: "Release",
      },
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
