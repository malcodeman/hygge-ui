import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "app/components/page-header";
import { PagePreviewCodeTabs } from "app/components/page-preview-code-tabs";
import { Heading } from "hygge-ui/heading";
import { Code, Text } from "hygge-ui/text";
import { ToggleGroupBasicExample } from "examples/toggle-group/basic";
import toggleGroupBasicCode from "examples/toggle-group/basic?raw";
import { ToggleGroupSizesExample } from "examples/toggle-group/sizes";
import toggleGroupSizesCode from "examples/toggle-group/sizes?raw";
import { ToggleGroupDisabledExample } from "examples/toggle-group/disabled";
import toggleGroupDisabledCode from "examples/toggle-group/disabled?raw";
import { ToggleGroupMultipleExample } from "examples/toggle-group/multiple";
import toggleGroupMultipleCode from "examples/toggle-group/multiple?raw";

export const Route = createFileRoute("/docs/components/toggle-group")({
  component: ToggleGroupPage,
});

function ToggleGroupPage() {
  return (
    <>
      <PageHeader
        title="Toggle Group"
        description="A set of two-state buttons that can be toggled on or off."
        githubLink="https://github.com/malcodeman/hygge-ui/blob/main/src/hygge-ui/toggle-group.tsx"
        className="mb-2"
        verified
      />
      <PagePreviewCodeTabs
        preview={<ToggleGroupBasicExample />}
        code={toggleGroupBasicCode}
      />
      <Heading level={2} className="mt-10 mb-2">
        Examples
      </Heading>
      <Heading level={3} size="lg" className="mb-2">
        Sizes
      </Heading>
      <Text className="mb-2">
        Use the <Code>size</Code> prop to change the size of the toggle group.
      </Text>
      <PagePreviewCodeTabs
        preview={<ToggleGroupSizesExample />}
        code={toggleGroupSizesCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Disabled
      </Heading>
      <Text className="mb-2">
        Use the <Code>disabled</Code> prop to disable the toggle group.
      </Text>
      <PagePreviewCodeTabs
        preview={<ToggleGroupDisabledExample />}
        code={toggleGroupDisabledCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Multiple
      </Heading>
      <Text className="mb-2">
        Use the <Code>multiple</Code> prop to allow multiple selections.
      </Text>
      <PagePreviewCodeTabs
        preview={<ToggleGroupMultipleExample />}
        code={toggleGroupMultipleCode}
      />
    </>
  );
}
