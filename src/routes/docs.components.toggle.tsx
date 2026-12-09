import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "app/components/page-header";
import { PagePreviewCodeTabs } from "app/components/page-preview-code-tabs";
import { Heading } from "hygge-ui/heading";
import { Code, Text } from "hygge-ui/text";
import { ToggleBasicExample } from "examples/toggle/basic";
import toggleBasicCode from "examples/toggle/basic?raw";
import { ToggleSizesExample } from "examples/toggle/sizes";
import toggleSizesCode from "examples/toggle/sizes?raw";
import { ToggleDisabledExample } from "examples/toggle/disabled";
import toggleDisabledCode from "examples/toggle/disabled?raw";

export const Route = createFileRoute("/docs/components/toggle")({
  component: TogglePage,
});

function TogglePage() {
  return (
    <>
      <PageHeader
        title="Toggle"
        description="A two-state button that can be toggled on or off."
        githubLink="https://github.com/malcodeman/hygge-ui/blob/main/src/hygge-ui/toggle.tsx"
        className="mb-2"
        verified
      />
      <PagePreviewCodeTabs
        preview={<ToggleBasicExample />}
        code={toggleBasicCode}
      />
      <Heading level={2} className="mt-10 mb-2">
        Examples
      </Heading>
      <Heading level={3} size="lg" className="mb-2">
        Sizes
      </Heading>
      <Text className="mb-2">
        Use the <Code>size</Code> prop to change the size of the toggle.
      </Text>
      <PagePreviewCodeTabs
        preview={<ToggleSizesExample />}
        code={toggleSizesCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Disabled
      </Heading>
      <Text className="mb-2">
        Use the <Code>disabled</Code> prop to disable the toggle.
      </Text>
      <PagePreviewCodeTabs
        preview={<ToggleDisabledExample />}
        code={toggleDisabledCode}
      />
    </>
  );
}
