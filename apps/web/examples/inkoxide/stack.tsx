import { Divider } from "@/registry/bases/inkoxide/components/divider/divider";
import { Heading } from "@/registry/bases/inkoxide/components/heading/heading";
import { Stack } from "@/registry/bases/inkoxide/components/stack/stack";
import { Text } from "@/registry/bases/inkoxide/components/text/text";
import { Document, Page } from "@/registry/bases/inkoxide/lib/pdf-primitives";

const DemoBody = () => (
  <Stack gap="md">
    <Heading level={2}>Section</Heading>
    <Text>First paragraph in the stack.</Text>
    <Text>Second paragraph with consistent spacing.</Text>
    <Divider spacing="lg" />
    <Stack gap="lg">
      <Heading level={3}>Wider gap</Heading>
      <Text>Content grouped with a larger vertical rhythm.</Text>
    </Stack>
  </Stack>
);

const Demo = () => (
  <Document>
    <Page size="A4" margin={30}>
      <DemoBody />
    </Page>
  </Document>
);

export default Demo;
