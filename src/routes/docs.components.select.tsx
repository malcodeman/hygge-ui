import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "app/components/page-header";
import { PagePreviewCodeTabs } from "app/components/page-preview-code-tabs";
import { Heading } from "hygge-ui/heading";
import { Code, Text } from "hygge-ui/text";
import { SelectBasicExample } from "examples/select/basic";
import selectBasicCode from "examples/select/basic?raw";
import { SelectVariantsExample } from "examples/select/variants";
import selectVariantsCode from "examples/select/variants?raw";
import { SelectSizeExample } from "examples/select/size";
import selectSizeCode from "examples/select/size?raw";
import { SelectOptionGroupExample } from "examples/select/option-group";
import selectOptionGroupCode from "examples/select/option-group?raw";
import { SelectDisabledExample } from "examples/select/disabled";
import selectDisabledCode from "examples/select/disabled?raw";
import { SelectInvalidExample } from "examples/select/invalid";
import selectInvalidCode from "examples/select/invalid?raw";
import { SelectMultipleExample } from "examples/select/multiple";
import selectMultipleCode from "examples/select/multiple?raw";
import { SelectPositioningExample } from "examples/select/positioning";
import selectPositioningCode from "examples/select/positioning?raw";
import { SelectCleanTriggerExample } from "examples/select/clean-trigger";
import selectCleanTriggerCode from "examples/select/clean-trigger?raw";
import { SelectItemDescriptionExample } from "examples/select/item-description";
import selectItemDescriptionCode from "examples/select/item-description?raw";
import { SelectAvatarSelectExample } from "examples/select/avatar-select";
import selectAvatarSelectCode from "examples/select/avatar-select?raw";

export const Route = createFileRoute("/docs/components/select")({
  component: SelectPage,
  head: () => ({
    meta: [
      {
        title: "Select | Hygge UI",
      },
    ],
  }),
});

function SelectPage() {
  return (
    <>
      <PageHeader
        title="Select"
        description="Used to pick a value from predefined options."
        githubLink="https://github.com/malcodeman/hygge-ui/blob/main/src/hygge-ui/select.tsx"
        className="mb-2"
        verified
      />
      <PagePreviewCodeTabs
        preview={<SelectBasicExample />}
        code={selectBasicCode}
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
        preview={<SelectVariantsExample />}
        code={selectVariantsCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Size
      </Heading>
      <Text className="mb-2">
        Use the <Code>size</Code> prop to change the size of the select
        component.
      </Text>
      <PagePreviewCodeTabs
        preview={<SelectSizeExample />}
        code={selectSizeCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Option Group
      </Heading>
      <Text className="mb-2">
        Use the <Code>SelectItemGroup</Code> component to group select options.
      </Text>
      <PagePreviewCodeTabs
        preview={<SelectOptionGroupExample />}
        code={selectOptionGroupCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Disabled
      </Heading>
      <Text className="mb-2">
        Use the <Code>disabled</Code> prop to disable select component.
      </Text>
      <PagePreviewCodeTabs
        preview={<SelectDisabledExample />}
        code={selectDisabledCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Invalid
      </Heading>
      <Text className="mb-2">
        Here&apos;s an example of how to compose the <Code>Select</Code>{" "}
        component with the
        <Code>Field</Code> component to display an error state.
      </Text>
      <PagePreviewCodeTabs
        preview={<SelectInvalidExample />}
        code={selectInvalidCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Multiple
      </Heading>
      <Text className="mb-2">
        Use the <Code>multiple</Code> prop to allow multiple selections.
      </Text>
      <PagePreviewCodeTabs
        preview={<SelectMultipleExample />}
        code={selectMultipleCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Positioning
      </Heading>
      <Text className="mb-2">
        Use the <Code>positioning</Code> prop to control the underlying{" "}
        <Code>floating-ui</Code> options of the select component.
      </Text>
      <PagePreviewCodeTabs
        preview={<SelectPositioningExample />}
        code={selectPositioningCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Clean Trigger
      </Heading>
      <Text className="mb-2">
        Use the <Code>clearable</Code> prop to to show a clear button. Clicking
        the clear button will clear the selected value.
      </Text>
      <PagePreviewCodeTabs
        preview={<SelectCleanTriggerExample />}
        code={selectCleanTriggerCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Item Description
      </Heading>
      <Text className="mb-2">
        Here&apos;s an example of how to render a description for each item.
      </Text>
      <PagePreviewCodeTabs
        preview={<SelectItemDescriptionExample />}
        code={selectItemDescriptionCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Avatar Select
      </Heading>
      <Text className="mb-2">
        Here&apos;s an example of how to compose the <Code>Select</Code> and the{" "}
        <Code>Avatar</Code>.
      </Text>
      <PagePreviewCodeTabs
        preview={<SelectAvatarSelectExample />}
        code={selectAvatarSelectCode}
      />
    </>
  );
}
