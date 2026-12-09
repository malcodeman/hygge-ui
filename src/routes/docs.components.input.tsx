import { Heading } from "hygge-ui/heading";
import { Code, Text } from "hygge-ui/text";
import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "app/components/page-header";
import { PagePreviewCodeTabs } from "app/components/page-preview-code-tabs";
import { InputBasicExample } from "examples/input/basic";
import inputBasicCode from "examples/input/basic?raw";
import { InputVariantsExample } from "examples/input/variants";
import inputVariantsCode from "examples/input/variants?raw";
import { InputSizesExample } from "examples/input/sizes";
import inputSizesCode from "examples/input/sizes?raw";
import { InputHelperTextExample } from "examples/input/helper-text";
import inputHelperTextCode from "examples/input/helper-text?raw";
import { InputErrorTextExample } from "examples/input/error-text";
import inputErrorTextCode from "examples/input/error-text?raw";
import { InputFieldExample } from "examples/input/field";
import inputFieldCode from "examples/input/field?raw";
import { InputStartIconExample } from "examples/input/start-icon";
import inputStartIconCode from "examples/input/start-icon?raw";
import { InputStartTextExample } from "examples/input/start-text";
import inputStartTextCode from "examples/input/start-text?raw";
import { InputStartAndEndTextExample } from "examples/input/start-and-end-text";
import inputStartAndEndTextCode from "examples/input/start-and-end-text?raw";
import { InputSelectExample } from "examples/input/select";
import inputSelectCode from "examples/input/select?raw";
import { InputStartAddonExample } from "examples/input/start-addon";
import inputStartAddonCode from "examples/input/start-addon?raw";
import { InputEndAddonExample } from "examples/input/end-addon";
import inputEndAddonCode from "examples/input/end-addon?raw";
import { InputStartAndEndAddonExample } from "examples/input/start-and-end-addon";
import inputStartAndEndAddonCode from "examples/input/start-and-end-addon?raw";
import { InputDisabledExample } from "examples/input/disabled";
import inputDisabledCode from "examples/input/disabled?raw";

export const Route = createFileRoute("/docs/components/input")({
  component: InputPage,
  head: () => ({
    meta: [
      {
        title: "Input | Hygge UI",
      },
    ],
  }),
});

function InputPage() {
  return (
    <>
      <PageHeader
        title="Input"
        description="Used to get user input in a text field."
        githubLink="https://github.com/malcodeman/hygge-ui/blob/main/src/hygge-ui/input.tsx"
        className="mb-2"
        verified
      />
      <PagePreviewCodeTabs
        preview={<InputBasicExample />}
        code={inputBasicCode}
      />
      <Heading level={2} className="mt-10 mb-2">
        Examples
      </Heading>
      <Heading level={3} size="lg" className="mb-2">
        Variants
      </Heading>
      <Text className="mb-2">
        Use the <Code>variant</Code> prop to change the visual style of the
        input.
      </Text>
      <PagePreviewCodeTabs
        preview={<InputVariantsExample />}
        code={inputVariantsCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Sizes
      </Heading>
      <Text className="mb-2">
        Use the <Code>size</Code> prop to change the size of the input.
      </Text>
      <PagePreviewCodeTabs
        preview={<InputSizesExample />}
        code={inputSizesCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Helper Text
      </Heading>
      <Text className="mb-2">
        Pair the input with the <Code>Field</Code> component to add helper text.
      </Text>
      <PagePreviewCodeTabs
        preview={<InputHelperTextExample />}
        code={inputHelperTextCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Error Text
      </Heading>
      <Text className="mb-2">
        Pair the input with the <Code>Field</Code> component to add error text.
      </Text>
      <PagePreviewCodeTabs
        preview={<InputErrorTextExample />}
        code={inputErrorTextCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Field
      </Heading>
      <Text className="mb-2">
        Compose the input with the <Code>Field</Code> component to add a label,
        helper text, and error text.
      </Text>
      <PagePreviewCodeTabs
        preview={<InputFieldExample />}
        code={inputFieldCode}
      />
      <Heading level={2} className="mt-10 mb-2">
        Element
      </Heading>
      <Text className="mb-2">
        Use the <Code>startElement</Code> and <Code>endElement</Code> on the
        <Code>InputGroup</Code> component to add an element to the start and end
        of the input.
      </Text>
      <Heading level={3} size="lg" className="mb-2">
        Start Icon
      </Heading>
      <PagePreviewCodeTabs
        preview={<InputStartIconExample />}
        code={inputStartIconCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Start Text
      </Heading>
      <PagePreviewCodeTabs
        preview={<InputStartTextExample />}
        code={inputStartTextCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Start and End Text
      </Heading>
      <PagePreviewCodeTabs
        preview={<InputStartAndEndTextExample />}
        code={inputStartAndEndTextCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Select
      </Heading>
      <PagePreviewCodeTabs
        preview={<InputSelectExample />}
        code={inputSelectCode}
      />
      <Heading level={2} className="mt-10 mb-2">
        Addon
      </Heading>
      <Text className="mb-2">
        Use the <Code>startAddon</Code> and <Code>endAddon</Code> on the
        <Code>InputGroup</Code> component to add an addon to the start and end
        of the input.
      </Text>
      <Heading level={3} size="lg" className="mb-2">
        Start Addon
      </Heading>
      <PagePreviewCodeTabs
        preview={<InputStartAddonExample />}
        code={inputStartAddonCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        End Addon
      </Heading>
      <PagePreviewCodeTabs
        preview={<InputEndAddonExample />}
        code={inputEndAddonCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Start and End Addon
      </Heading>
      <PagePreviewCodeTabs
        preview={<InputStartAndEndAddonExample />}
        code={inputStartAndEndAddonCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Disabled
      </Heading>
      <Text className="mb-2">
        Use the <Code>disabled</Code> prop to disable the input.
      </Text>
      <PagePreviewCodeTabs
        preview={<InputDisabledExample />}
        code={inputDisabledCode}
      />
    </>
  );
}
