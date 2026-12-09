import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "app/components/page-header";
import { PagePreviewCodeTabs } from "app/components/page-preview-code-tabs";
import { Heading } from "hygge-ui/heading";
import { Code, Text } from "hygge-ui/text";
import { RadioCardBasicExample } from "examples/radio-card/basic";
import radioCardBasicCode from "examples/radio-card/basic?raw";
import { RadioCardDescriptionExample } from "examples/radio-card/description";
import radioCardDescriptionCode from "examples/radio-card/description?raw";
import { RadioCardSizesExample } from "examples/radio-card/sizes";
import radioCardSizesCode from "examples/radio-card/sizes?raw";
import { RadioCardStatesExample } from "examples/radio-card/states";
import radioCardStatesCode from "examples/radio-card/states?raw";
import { RadioCardColorsExample } from "examples/radio-card/colors";
import radioCardColorsCode from "examples/radio-card/colors?raw";
import { RadioCardIconExample } from "examples/radio-card/icon";
import radioCardIconCode from "examples/radio-card/icon?raw";

export const Route = createFileRoute("/docs/components/radio-card")({
  component: RadioCardPage,
  head: () => ({
    meta: [
      {
        title: "Radio Card | Hygge UI",
      },
    ],
  }),
});

function RadioCardPage() {
  return (
    <>
      <PageHeader
        title="Radio Card"
        description="Used to select an option from list."
        githubLink="https://github.com/malcodeman/hygge-ui/blob/main/src/hygge-ui/radio-card.tsx"
        className="mb-2"
        verified
      />
      <PagePreviewCodeTabs
        preview={<RadioCardBasicExample />}
        code={radioCardBasicCode}
      />
      <Heading level={2} className="mt-10 mb-2">
        Examples
      </Heading>
      <Heading level={3} size="lg" className="mb-2">
        Description
      </Heading>
      <Text className="mb-2">
        Here&apos;s an example of how to add some further description to the
        radio card.
      </Text>
      <PagePreviewCodeTabs
        preview={<RadioCardDescriptionExample />}
        code={radioCardDescriptionCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Sizes
      </Heading>
      <Text className="mb-2">
        Pass the <Code>size</Code> prop to the <Code>RadioCardRoot</Code>{" "}
        component o change the size of the radio card.
      </Text>
      <PagePreviewCodeTabs
        preview={<RadioCardSizesExample />}
        code={radioCardSizesCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        States
      </Heading>
      <Text className="mb-2">
        Pass the <Code>disabled</Code> or <Code>invalid</Code> prop to the{" "}
        <Code>RadioCardGroup</Code> component to change the visual state of the
        radio.
      </Text>
      <PagePreviewCodeTabs
        preview={<RadioCardStatesExample />}
        code={radioCardStatesCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Colors
      </Heading>
      <Text className="mb-2">
        Pass the <Code>colorPalette</Code> prop to the{" "}
        <Code>RadioCardGroup</Code> component to change the color of the radio
        card.
      </Text>
      <PagePreviewCodeTabs
        preview={<RadioCardColorsExample />}
        code={radioCardColorsCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Icon
      </Heading>
      <Text className="mb-2">
        Pass the <Code>icon</Code> prop to the <Code>RadioCard</Code> component
        to render a custom icon inside the radio card.
      </Text>
      <PagePreviewCodeTabs
        preview={<RadioCardIconExample />}
        code={radioCardIconCode}
      />
    </>
  );
}
