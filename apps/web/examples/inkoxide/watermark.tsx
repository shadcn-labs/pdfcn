import { Heading } from "@/registry/bases/inkoxide/components/heading/heading";
import { Text } from "@/registry/bases/inkoxide/components/text/text";
import { PdfWatermark } from "@/registry/bases/inkoxide/components/watermark/watermark";
import {
  Document,
  Page,
  View,
} from "@/registry/bases/inkoxide/lib/pdf-primitives";

const DemoBody = () => (
  <View>
    <Heading level={1}>Draft Document</Heading>
    <Text>
      This report is under review and should not be distributed externally.
    </Text>
    <Text>
      The watermark sits behind the content while remaining clearly visible.
    </Text>
    <Text>
      Use watermarks for draft, confidential, sample, or approval states.
    </Text>
  </View>
);

const Demo = () => (
  <Document>
    <Page size="A4" margin={40}>
      <PdfWatermark text="DRAFT" />
      <DemoBody />
    </Page>
  </Document>
);

export default Demo;
