import { Heading } from "hygge-ui/heading";
import { Code, Text } from "hygge-ui/text";
import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "app/components/page-header";
import { PagePreviewCodeTabs } from "app/components/page-preview-code-tabs";
import { RadioBasicExample } from "examples/radio/basic";
import radioBasicCode from "examples/radio/basic?raw";
import { RadioSizesExample } from "examples/radio/sizes";
import radioSizesCode from "examples/radio/sizes?raw";
import { RadioStatesExample } from "examples/radio/states";
import radioStatesCode from "examples/radio/states?raw";
import { RadioColorExample } from "examples/radio/color";
import radioColorCode from "examples/radio/color?raw";

export const Route = createFileRoute("/docs/components/radio")({
  component: RadioPage,
  head: () => ({
    meta: [{ title: "Radio | Hygge UI" }],
  }),
});

function RadioPage() {
  return (
    <>
      <PageHeader
        title="Radio"
        description="Used to select one option from several options."
        githubLink="https://github.com/malcodeman/hygge-ui/blob/main/src/hygge-ui/radio.tsx"
        className="mb-2"
        verified
      />
      <PagePreviewCodeTabs
        preview={<RadioBasicExample />}
        code={radioBasicCode}
      />
      <Heading level={2} className="mt-10 mb-2">
        Examples
      </Heading>
      <Heading level={3} size="lg" className="mb-2">
        Sizes
      </Heading>
      <Text className="mb-2">
        Pass the <Code>size</Code> prop to the RadioGroup component to change
        the size of the radio component.
      </Text>
      <PagePreviewCodeTabs
        preview={<RadioSizesExample />}
        code={radioSizesCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        States
      </Heading>
      <Text className="mb-2">
        Pass the <Code>disabled</Code> or <Code>invalid</Code> prop to the{" "}
        <Code>RadioGroup</Code> component to change the visual state of the
        radio.
      </Text>
      <PagePreviewCodeTabs
        preview={<RadioStatesExample />}
        code={radioStatesCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Color
      </Heading>
      <Text className="mb-2">
        Use the <Code>colorPalette</Code> prop to change the color of the radio.
      </Text>
      <PagePreviewCodeTabs
        preview={<RadioColorExample />}
        code={radioColorCode}
      />
    </>
  );
}
