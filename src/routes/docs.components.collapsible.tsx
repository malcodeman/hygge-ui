import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "app/components/page-header";
import { PagePreviewCodeTabs } from "app/components/page-preview-code-tabs";
import { Heading } from "hygge-ui/heading";
import { Code, Text } from "hygge-ui/text";
import { CollapsibleBasicExample } from "examples/collapsible/basic";
import collapsibleBasicCode from "examples/collapsible/basic?raw";
import { CollapsibleInitialOpenExample } from "examples/collapsible/initial-open";
import collapsibleInitialOpenCode from "examples/collapsible/initial-open?raw";
import { CollapsiblePartialHeightExample } from "examples/collapsible/partial-height";
import collapsiblePartialHeightCode from "examples/collapsible/partial-height?raw";
import { CollapsibleDisabledExample } from "examples/collapsible/disabled";
import collapsibleDisabledCode from "examples/collapsible/disabled?raw";
import { CollapsibleLazyMountedExample } from "examples/collapsible/lazy-mounted";
import collapsibleLazyMountedCode from "examples/collapsible/lazy-mounted?raw";
import { CollapsibleHideModeExample } from "examples/collapsible/hide-mode";
import collapsibleHideModeCode from "examples/collapsible/hide-mode?raw";

export const Route = createFileRoute("/docs/components/collapsible")({
  component: CollapsiblePage,
  head: () => ({
    meta: [
      {
        title: "Collapsible | Hygge UI",
      },
    ],
  }),
});

function CollapsiblePage() {
  return (
    <>
      <PageHeader
        title="Collapsible"
        description="Used to expand and collapse additional content."
        githubLink="https://github.com/malcodeman/hygge-ui/blob/main/src/hygge-ui/collapsible.tsx"
        className="mb-2"
        verified
      />
      <PagePreviewCodeTabs
        preview={<CollapsibleBasicExample />}
        code={collapsibleBasicCode}
      />
      <Heading level={2} className="mt-10 mb-2">
        Examples
      </Heading>
      <Heading level={3} size="lg" className="mb-2">
        Initial Open
      </Heading>
      <Text className="mb-2">
        Use the <Code>defaultOpen</Code> prop to render the collapsible in an
        open state by default.
      </Text>
      <PagePreviewCodeTabs
        preview={<CollapsibleInitialOpenExample />}
        code={collapsibleInitialOpenCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Partial Height
      </Heading>
      <Text className="mb-2">
        Use the <Code>collapsedHeight</Code> prop to show a preview of the
        content when collapsed.
      </Text>
      <PagePreviewCodeTabs
        preview={<CollapsiblePartialHeightExample />}
        code={collapsiblePartialHeightCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Disabled
      </Heading>
      <Text className="mb-2">
        Use the <Code>disabled</Code> prop to prevent the collapsible from being
        toggled.
      </Text>
      <PagePreviewCodeTabs
        preview={<CollapsibleDisabledExample />}
        code={collapsibleDisabledCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Lazy Mounted
      </Heading>
      <Text className="mb-2">
        Use the <Code>unmountOnExit</Code> prop to make the content unmount when
        collapsed.
      </Text>
      <PagePreviewCodeTabs
        preview={<CollapsibleLazyMountedExample />}
        code={collapsibleLazyMountedCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Hide Mode
      </Heading>
      <Text className="mb-2">
        Use <Code>hideMode="activity"</Code> to keep collapsed content mounted
        while React pauses the effects in its subtree. The default,{" "}
        <Code>display-none</Code>, hides the content but leaves its effects
        running.
      </Text>
      <PagePreviewCodeTabs
        preview={<CollapsibleHideModeExample />}
        code={collapsibleHideModeCode}
      />
    </>
  );
}
