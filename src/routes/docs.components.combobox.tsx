import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "app/components/page-header";
import { PagePreviewCodeTabs } from "app/components/page-preview-code-tabs";
import { Heading } from "hygge-ui/heading";
import { Code, Text } from "hygge-ui/text";
import { ComboboxBasicExample } from "examples/combobox/basic";
import comboboxBasicCode from "examples/combobox/basic?raw";
import { ComboboxVariantsExample } from "examples/combobox/variants";
import comboboxVariantsCode from "examples/combobox/variants?raw";
import { ComboboxSizesExample } from "examples/combobox/sizes";
import comboboxSizesCode from "examples/combobox/sizes?raw";
import { ComboboxOptionGroupExample } from "examples/combobox/option-group";
import comboboxOptionGroupCode from "examples/combobox/option-group?raw";
import { ComboboxDisabledExample } from "examples/combobox/disabled";
import comboboxDisabledCode from "examples/combobox/disabled?raw";
import { ComboboxInvalidExample } from "examples/combobox/invalid";
import comboboxInvalidCode from "examples/combobox/invalid?raw";
import { ComboboxMultipleExample } from "examples/combobox/multiple";
import comboboxMultipleCode from "examples/combobox/multiple?raw";
import { ComboboxPositioningExample } from "examples/combobox/positioning";
import comboboxPositioningCode from "examples/combobox/positioning?raw";

export const Route = createFileRoute("/docs/components/combobox")({
  component: ComboboxPage,
  head: () => ({
    meta: [
      {
        title: "Combobox | Hygge UI",
      },
    ],
  }),
});

function ComboboxPage() {
  return (
    <>
      <PageHeader
        title="Combobox"
        description="A versatile input component that combines a text input with a listbox, allowing users to filter a list of options and select single or multiple values."
        githubLink="https://github.com/malcodeman/hygge-ui/blob/main/src/hygge-ui/combobox.tsx"
        className="mb-2"
        verified
      />
      <PagePreviewCodeTabs
        preview={<ComboboxBasicExample />}
        code={comboboxBasicCode}
      />
      <Heading level={2} className="mt-10 mb-2">
        Examples
      </Heading>
      <Heading level={3} size="lg" className="mb-2">
        Variants
      </Heading>
      <Text className="mb-2">
        Use the <Code>variant</Code> prop to change the style of the select
        component.
      </Text>
      <PagePreviewCodeTabs
        preview={<ComboboxVariantsExample />}
        code={comboboxVariantsCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Sizes
      </Heading>
      <Text className="mb-2">
        Use the <Code>size</Code> prop to change the size of the combobox
        component.
      </Text>
      <PagePreviewCodeTabs
        preview={<ComboboxSizesExample />}
        code={comboboxSizesCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Option Group
      </Heading>
      <Text className="mb-2">
        Use the <Code>ComboboxItemGroup</Code> component to group combobox
        options.
      </Text>
      <PagePreviewCodeTabs
        preview={<ComboboxOptionGroupExample />}
        code={comboboxOptionGroupCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Disabled
      </Heading>
      <Text className="mb-2">
        Use the <Code>disabled</Code> prop to disable combobox component.
      </Text>
      <PagePreviewCodeTabs
        preview={<ComboboxDisabledExample />}
        code={comboboxDisabledCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Invalid
      </Heading>
      <Text className="mb-2">
        Here&apos;s an example of how to compose the <Code>Combobox</Code>{" "}
        component with the <Code>Field</Code> component to display an error
        state.
      </Text>
      <PagePreviewCodeTabs
        preview={<ComboboxInvalidExample />}
        code={comboboxInvalidCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Multiple
      </Heading>
      <Text className="mb-2">
        Use the <Code>multiple</Code> prop to allow multiple selections.
      </Text>
      <PagePreviewCodeTabs
        preview={<ComboboxMultipleExample />}
        code={comboboxMultipleCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Positioning
      </Heading>
      <Text className="mb-2">
        Use the <Code>positioning</Code> prop to control the underlying{" "}
        <Code>floating-ui</Code> options of the combobox component.
      </Text>
      <PagePreviewCodeTabs
        preview={<ComboboxPositioningExample />}
        code={comboboxPositioningCode}
      />
    </>
  );
}
