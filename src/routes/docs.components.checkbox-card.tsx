import { Heading } from "hygge-ui/heading";
import { Code, Text } from "hygge-ui/text";
import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "app/components/page-header";
import { PagePreviewCodeTabs } from "app/components/page-preview-code-tabs";
import { CheckboxCardBasicExample } from "examples/checkbox-card/basic";
import checkboxCardBasicCode from "examples/checkbox-card/basic?raw";
import { CheckboxCardDescriptionExample } from "examples/checkbox-card/description";
import checkboxCardDescriptionCode from "examples/checkbox-card/description?raw";
import { CheckboxCardStatesExample } from "examples/checkbox-card/states";
import checkboxCardStatesCode from "examples/checkbox-card/states?raw";

export const Route = createFileRoute("/docs/components/checkbox-card")({
  component: CheckboxCardPage,
  head: () => ({
    meta: [
      {
        title: "Checkbox Card | Hygge UI",
      },
    ],
  }),
});

function CheckboxCardPage() {
  return (
    <>
      <PageHeader
        title="Checkbox Card"
        description="Used to select or deselect options displayed within cards."
        githubLink="https://github.com/malcodeman/hygge-ui/blob/main/src/hygge-ui/checkbox-card.tsx"
        className="mb-2"
        verified
      />
      <PagePreviewCodeTabs
        preview={<CheckboxCardBasicExample />}
        code={checkboxCardBasicCode}
      />
      <Heading level={2} className="mt-10 mb-2">
        Examples
      </Heading>
      <Heading level={3} size="lg" className="mb-2">
        Description
      </Heading>
      <Text className="mb-2">
        Use the <Code>description</Code> prop to add a description to the
        checkbox card.
      </Text>
      <PagePreviewCodeTabs
        preview={<CheckboxCardDescriptionExample />}
        code={checkboxCardDescriptionCode}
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
        preview={<CheckboxCardStatesExample />}
        code={checkboxCardStatesCode}
      />
    </>
  );
}
