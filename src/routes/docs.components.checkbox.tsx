import { Heading } from "hygge-ui/heading";
import { Code, Text } from "hygge-ui/text";
import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "app/components/page-header";
import { PagePreviewCodeTabs } from "app/components/page-preview-code-tabs";
import { CheckboxBasicExample } from "examples/checkbox/basic";
import checkboxBasicCode from "examples/checkbox/basic?raw";
import { CheckboxSizesExample } from "examples/checkbox/sizes";
import checkboxSizesCode from "examples/checkbox/sizes?raw";
import { CheckboxStatesExample } from "examples/checkbox/states";
import checkboxStatesCode from "examples/checkbox/states?raw";
import { CheckboxLabelPositionExample } from "examples/checkbox/label-position";
import checkboxLabelPositionCode from "examples/checkbox/label-position?raw";
import { CheckboxCompositionExample } from "examples/checkbox/composition";
import checkboxCompositionCode from "examples/checkbox/composition?raw";

export const Route = createFileRoute("/docs/components/checkbox")({
  component: CheckboxPage,
  head: () => ({
    meta: [
      {
        title: "Checkbox | Hygge UI",
      },
    ],
  }),
});

function CheckboxPage() {
  return (
    <>
      <PageHeader
        title="Checkbox"
        description="Used in forms when a user needs to select multiple values from several options."
        githubLink="https://github.com/malcodeman/hygge-ui/blob/main/src/hygge-ui/checkbox.tsx"
        className="mb-2"
        verified
      />
      <PagePreviewCodeTabs
        preview={<CheckboxBasicExample />}
        code={checkboxBasicCode}
      />
      <Heading level={2} className="mt-10 mb-2">
        Examples
      </Heading>
      <Heading level={3} size="lg" className="mb-2">
        Sizes
      </Heading>
      <Text className="mb-2">
        Pass the <Code>size</Code> prop to the <Code>Checkbox</Code> component
        to change the size of the checkbox.
      </Text>
      <PagePreviewCodeTabs
        preview={<CheckboxSizesExample />}
        code={checkboxSizesCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        States
      </Heading>
      <Text className="mb-2">
        Pass the <Code>disabled</Code> or <Code>invalid</Code> prop to the{" "}
        <Code>Checkbox</Code> component to change the visual state of the
        checkbox.
      </Text>
      <PagePreviewCodeTabs
        preview={<CheckboxStatesExample />}
        code={checkboxStatesCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Label Position
      </Heading>
      <Text className="mb-2">
        Here&apos;s an example of how to change the label position to the left.
      </Text>
      <PagePreviewCodeTabs
        preview={<CheckboxLabelPositionExample />}
        code={checkboxLabelPositionCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Composition
      </Heading>
      <Text className="mb-2">
        Here&apos;s an example of how to compose a checkbox with a field
        component.
      </Text>
      <PagePreviewCodeTabs
        preview={<CheckboxCompositionExample />}
        code={checkboxCompositionCode}
      />
    </>
  );
}
