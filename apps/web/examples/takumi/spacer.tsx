import { Heading } from "@/registry/bases/takumi/components/heading/heading";
import { PdfSignatureBlock } from "@/registry/bases/takumi/components/signature/signature";
import { Spacer } from "@/registry/bases/takumi/components/spacer/spacer";
import { Text } from "@/registry/bases/takumi/components/text/text";
import { PdfcnThemeProvider } from "@/registry/bases/takumi/components/theme-provider";

const DemoBody = () => (
  <div style={{ display: "flex", flexDirection: "column" }}>
    <Spacer size={48} />
    <Text align="center" color="mutedForeground" transform="uppercase" noMargin>
      Certificate of completion
    </Text>
    <Spacer size={12} />
    <Heading level={1} align="center" noMargin>
      Priya Shah
    </Heading>
    <Spacer size={24} />
    <Text align="center" noMargin>
      has successfully completed the Advanced Typography course.
    </Text>
    <Spacer size={96} />
    <PdfSignatureBlock
      variant="single"
      label="Course Director"
      name="Daniel Reyes"
      date="9 October 2026"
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
