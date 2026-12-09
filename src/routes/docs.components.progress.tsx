import { Heading } from "hygge-ui/heading";
import { Code, Text } from "hygge-ui/text";
import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "app/components/page-header";
import { PagePreviewCodeTabs } from "app/components/page-preview-code-tabs";
import { ProgressBasicExample } from "examples/progress/basic";
import progressBasicCode from "examples/progress/basic?raw";
import { ProgressSizesExample } from "examples/progress/sizes";
import progressSizesCode from "examples/progress/sizes?raw";
import { ProgressColorExample } from "examples/progress/color";
import progressColorCode from "examples/progress/color?raw";
import { ProgressLabelExample } from "examples/progress/label";
import progressLabelCode from "examples/progress/label?raw";
import { ProgressValueTextExample } from "examples/progress/value-text";
import progressValueTextCode from "examples/progress/value-text?raw";
import { ProgressIndeterminateExample } from "examples/progress/indeterminate";
import progressIndeterminateCode from "examples/progress/indeterminate?raw";

export const Route = createFileRoute("/docs/components/progress")({
  component: ProgressPage,
  head: () => ({
    meta: [
      {
        title: "Progress | Hygge UI",
      },
    ],
  }),
});

function ProgressPage() {
  return (
    <>
      <PageHeader
        title="Progress"
        description="Used to display the progress status for a task."
        githubLink="https://github.com/malcodeman/hygge-ui/blob/main/src/hygge-ui/progress.tsx"
        className="mb-2"
        verified
      />
      <PagePreviewCodeTabs
        preview={<ProgressBasicExample />}
        code={progressBasicCode}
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
        preview={<ProgressSizesExample />}
        code={progressSizesCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Color
      </Heading>
      <Text className="mb-2">
        Use the <Code>colorPalette</Code> prop to change the color of the
        progress bar.
      </Text>
      <PagePreviewCodeTabs
        preview={<ProgressColorExample />}
        code={progressColorCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Label
      </Heading>
      <Text className="mb-2">
        Use the <Code>label</Code> prop to add a label to the progress bar.
      </Text>
      <PagePreviewCodeTabs
        preview={<ProgressLabelExample />}
        code={progressLabelCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Value Text
      </Heading>
      <Text className="mb-2">
        Use the <Code>showValueText</Code> prop to add a value text to the
        progress bar.
      </Text>
      <PagePreviewCodeTabs
        preview={<ProgressValueTextExample />}
        code={progressValueTextCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Indeterminate
      </Heading>
      <Text className="mb-2">
        Set the value to <Code>null</Code> to show an indeterminate progress
        bar.
      </Text>
      <PagePreviewCodeTabs
        preview={<ProgressIndeterminateExample />}
        code={progressIndeterminateCode}
      />
    </>
  );
}
