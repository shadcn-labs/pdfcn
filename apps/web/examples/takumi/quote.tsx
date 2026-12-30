import { Quote } from "@/registry/bases/takumi/components/quote/quote";
import { PdfcnThemeProvider } from "@/registry/bases/takumi/components/theme-provider";

const DemoBody = () => (
  <div style={{ display: "flex", flexDirection: "column" }}>
    <Quote
      text="Every household should be able to choose clean power, whether they own a roof or not."
      cite="Rosa Delgado, CEO of Solace Energy"
    />
    <Quote
      text="Good design in healthcare is measured in anxiety removed."
      cite="A principle I design by"
      align="center"
    />
    <Quote
      text="Orbit turned a two-hour chore into a five-minute task."
      cite="A happy customer"
      accentColor="success"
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
