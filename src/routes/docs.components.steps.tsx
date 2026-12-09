import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "app/components/page-header";
import { PagePreviewCodeTabs } from "app/components/page-preview-code-tabs";
import { Heading } from "hygge-ui/heading";
import { Code, Text } from "hygge-ui/text";
import { StepsBasicExample } from "examples/steps/basic";
import stepsBasicCode from "examples/steps/basic?raw";
import { StepsSizesExample } from "examples/steps/sizes";
import stepsSizesCode from "examples/steps/sizes?raw";
import { StepsIconExample } from "examples/steps/icon";
import stepsIconCode from "examples/steps/icon?raw";

export const Route = createFileRoute("/docs/components/steps")({
  component: StepsPage,
  head: () => ({
    meta: [
      {
        title: "Steps | Hygge UI",
      },
    ],
  }),
});

function StepsPage() {
  return (
    <>
      <PageHeader
        title="Steps"
        description="Used to indicate progress through a multi-step process."
        githubLink="https://github.com/malcodeman/hygge-ui/blob/main/src/hygge-ui/steps.tsx"
        className="mb-2"
        verified
      />
      <PagePreviewCodeTabs
        preview={<StepsBasicExample />}
        code={stepsBasicCode}
      />
      <Heading level={2} className="mt-10 mb-2">
        Examples
      </Heading>
      <Heading level={3} size="lg" className="mb-2">
        Sizes
      </Heading>
      <Text className="mb-2">
        Use the <Code>size</Code> prop to change the size of the steps
        component.
      </Text>
      <PagePreviewCodeTabs
        preview={<StepsSizesExample />}
        code={stepsSizesCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Icon
      </Heading>
      <Text className="mb-2">
        Pass the <Code>icon</Code> prop to the <Code>StepsItem</Code> component
        to display an icon.
      </Text>
      <PagePreviewCodeTabs
        preview={<StepsIconExample />}
        code={stepsIconCode}
      />
    </>
  );
}
