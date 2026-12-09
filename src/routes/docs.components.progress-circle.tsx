import { Heading } from "hygge-ui/heading";
import { Code, Text } from "hygge-ui/text";
import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "app/components/page-header";
import { PagePreviewCodeTabs } from "app/components/page-preview-code-tabs";
import { ProgressCircleBasicExample } from "examples/progress-circle/basic";
import progressCircleBasicCode from "examples/progress-circle/basic?raw";
import { ProgressCircleSizesExample } from "examples/progress-circle/sizes";
import progressCircleSizesCode from "examples/progress-circle/sizes?raw";
import { ProgressCircleColorExample } from "examples/progress-circle/color";
import progressCircleColorCode from "examples/progress-circle/color?raw";
import { ProgressCircleValueTextExample } from "examples/progress-circle/value-text";
import progressCircleValueTextCode from "examples/progress-circle/value-text?raw";
import { ProgressCircleIndeterminateExample } from "examples/progress-circle/indeterminate";
import progressCircleIndeterminateCode from "examples/progress-circle/indeterminate?raw";

export const Route = createFileRoute("/docs/components/progress-circle")({
  component: ProgressCirclePage,
  head: () => ({
    meta: [
      {
        title: "Progress Circle | Hygge UI",
      },
    ],
  }),
});

function ProgressCirclePage() {
  return (
    <>
      <PageHeader
        title="Progress Circle"
        description="Used to display a task's progress in a circular form."
        githubLink="https://github.com/malcodeman/hygge-ui/blob/main/src/hygge-ui/progress-circle.tsx"
        className="mb-2"
        verified
      />
      <PagePreviewCodeTabs
        preview={<ProgressCircleBasicExample />}
        code={progressCircleBasicCode}
      />
      <Heading level={2} className="mt-10 mb-2">
        Examples
      </Heading>
      <Heading level={3} size="lg" className="mb-2">
        Sizes
      </Heading>
      <Text className="mb-2">
        Use the <Code>size</Code> prop to change the size of the progress bar.
      </Text>
      <PagePreviewCodeTabs
        preview={<ProgressCircleSizesExample />}
        code={progressCircleSizesCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Color
      </Heading>
      <Text className="mb-2">
        Use the <Code>colorPalette</Code> prop to change the color of the
        progress circle.
      </Text>
      <PagePreviewCodeTabs
        preview={<ProgressCircleColorExample />}
        code={progressCircleColorCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Value Text
      </Heading>
      <Text className="mb-2">
        Use the <Code>showValueText</Code> prop to add a value text to the
        progress bar.
      </Text>
      <PagePreviewCodeTabs
        preview={<ProgressCircleValueTextExample />}
        code={progressCircleValueTextCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Indeterminate
      </Heading>
      <Text className="mb-2">
        Set the value to <Code>null</Code> to show an indeterminate progress
        bar.
      </Text>
      <PagePreviewCodeTabs
        preview={<ProgressCircleIndeterminateExample />}
        code={progressCircleIndeterminateCode}
      />
    </>
  );
}
