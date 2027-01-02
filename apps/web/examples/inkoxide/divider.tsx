import { Divider } from "@/registry/bases/inkoxide/components/divider/divider";
import { Heading } from "@/registry/bases/inkoxide/components/heading/heading";
import { Text } from "@/registry/bases/inkoxide/components/text/text";
import {
  Document,
  Page,
  View,
} from "@/registry/bases/inkoxide/lib/pdf-primitives";

const DemoBody = () => (
  <View>
    <Heading level={2}>Section 1</Heading>
    <Text>Content here.</Text>
    <Divider />
    <Heading level={2}>Section 2</Heading>
    <Text>More content.</Text>
    <Divider variant="dashed" />
    <Heading level={2}>Section 3</Heading>
    <Text>More content.</Text>
    <Divider variant="dotted" />
    <Heading level={2}>Section 4</Heading>
    <Text>More content.</Text>
    <Divider label="Section Divider" />
    <Heading level={2}>Section 5</Heading>
    <Text>More content.</Text>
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
