import { Heading } from "@/registry/bases/takumi/components/heading/heading";
import { PdfcnThemeProvider } from "@/registry/bases/takumi/components/theme-provider";
import { Totals } from "@/registry/bases/takumi/components/totals/totals";

const DemoBody = () => (
  <div style={{ display: "flex", flexDirection: "column" }}>
    <Heading level={3}>Invoice</Heading>
    <Totals
      items={[
        { label: "Subtotal", value: "$8,250" },
        { label: "Tax (20%)", value: "$1,650" },
      ]}
      totalLabel="Total due"
      total="$9,900"
    />
    <Heading level={3}>Receipt</Heading>
    <div style={{ display: "flex", flexDirection: "column", width: "180pt" }}>
      <Totals
        align="full"
        items={[
          { label: "Subtotal", value: "$16.50" },
          { label: "Tip", value: "$2.00" },
        ]}
        totalLabel="Paid by card"
        total="$18.50"
      />
    </div>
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
