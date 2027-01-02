import { Heading } from "@/registry/bases/inkoxide/components/heading/heading";
import { PageBreak } from "@/registry/bases/inkoxide/components/page-break/page-break";
import { Text } from "@/registry/bases/inkoxide/components/text/text";
import {
  Document,
  Page,
  View,
} from "@/registry/bases/inkoxide/lib/pdf-primitives";

const DemoBody = () => (
  <View>
    <Heading level={1}>Section 1</Heading>
    <Text>Content on the first page.</Text>
    <PageBreak />
    <Heading level={1}>Section 2</Heading>
    <Text>Content on the second page.</Text>
  </View>
);

const Demo = () => (
  <Document>
    <Page size="A4" margin={30}>
      <DemoBody />
    </Page>
  </Document>
);

export default Demo;
