import { PdfAddresses } from "@/registry/bases/takumi/components/addresses/addresses";
import { PdfcnThemeProvider } from "@/registry/bases/takumi/components/theme-provider";

const DemoBody = () => (
  <>
    <PdfAddresses
      fromLabel="From"
      from={"Northwind Studio\n12 Market Street\nLisbon, Portugal"}
      toLabel="Bill to"
      to={"Harbour & Co.\n400 Harbour Road\nSydney, Australia"}
    />
    <PdfAddresses
      fromLabel="Ship from"
      from={"Tallow Supply\nUnit 4, Dock Road\nRotterdam, NL"}
      toLabel="Ship to"
      to={"Jamie Ortiz\n19 Rue des Lilas\nLyon, FR"}
    />
  </>
);

const Demo = () => (
  <div style={{ display: "flex", flexDirection: "column" }}>
    <PdfcnThemeProvider>
      <DemoBody />
    </PdfcnThemeProvider>
  </div>
);

export default Demo;
