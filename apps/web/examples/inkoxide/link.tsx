import { Link } from "@/registry/bases/inkoxide/components/link/link";
import { Section } from "@/registry/bases/inkoxide/components/section/section";
import { Text } from "@/registry/bases/inkoxide/components/text/text";
import {
  Document,
  Page,
  View,
} from "@/registry/bases/inkoxide/lib/pdf-primitives";

const DemoBody = () => (
  <Section spacing="none">
    <Link href="https://pdfcn.dev">Documentation</Link>
    <Link href="#section-1" color="primary">
      Internal link
    </Link>
    <View id="section-1">
      <Text>The section the internal link goes to.</Text>
    </View>
  </Section>
);

const Demo = () => (
  <Document>
    <Page size="A4" margin={30}>
      <DemoBody />
    </Page>
  </Document>
);

export default Demo;
