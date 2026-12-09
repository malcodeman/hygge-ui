import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "app/components/page-header";
import { PagePreviewCodeTabs } from "app/components/page-preview-code-tabs";
import { Heading } from "hygge-ui/heading";
import { Code, Text } from "hygge-ui/text";
import { TabsBasicExample } from "examples/tabs/basic";
import tabsBasicCode from "examples/tabs/basic?raw";
import { TabsVariantsExample } from "examples/tabs/variants";
import tabsVariantsCode from "examples/tabs/variants?raw";
import { TabsLazyMountedExample } from "examples/tabs/lazy-mounted";
import tabsLazyMountedCode from "examples/tabs/lazy-mounted?raw";
import { TabsLinksExample } from "examples/tabs/links";
import tabsLinksCode from "examples/tabs/links?raw";
import { TabsDisabledTabExample } from "examples/tabs/disabled-tab";
import tabsDisabledTabCode from "examples/tabs/disabled-tab?raw";

export const Route = createFileRoute("/docs/components/tabs")({
  component: TabsPage,
  head: () => ({
    meta: [
      {
        title: "Tabs | Hygge UI",
      },
    ],
  }),
});

function TabsPage() {
  return (
    <>
      <PageHeader
        title="Tabs"
        description="Used to display content in a tabbed interface."
        githubLink="https://github.com/malcodeman/hygge-ui/blob/main/src/hygge-ui/tabs.tsx"
        className="mb-2"
        verified
      />
      <PagePreviewCodeTabs
        preview={<TabsBasicExample />}
        code={tabsBasicCode}
      />
      <Heading level={2} className="mt-10 mb-2">
        Examples
      </Heading>
      <Heading level={3} size="lg" className="mb-2">
        Variants
      </Heading>
      <Text className="mb-2">
        Use the <Code>variant</Code> prop to change the visual style of the
        tabs.
      </Text>
      <PagePreviewCodeTabs
        preview={<TabsVariantsExample />}
        code={tabsVariantsCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Lazy Mounted
      </Heading>
      <Text className="mb-2">
        Use the <Code>lazyMount</Code> and/or <Code>unmountOnExit</Code> prop to
        only render the tab content when it is active. This can be useful for
        performance optimization.
      </Text>
      <PagePreviewCodeTabs
        preview={<TabsLazyMountedExample />}
        code={tabsLazyMountedCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Links
      </Heading>
      <Text className="mb-2">
        Pass the <Code>asChild</Code> prop to the <Code>TabsTrigger</Code>{" "}
        component to render a link as a tab. When a tab is clicked, the link
        will be navigated to.
      </Text>
      <PagePreviewCodeTabs
        preview={<TabsLinksExample />}
        code={tabsLinksCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Disabled Tab
      </Heading>
      <Text className="mb-2">
        Set the <Code>disabled</Code> prop on the <Code>TabsTrigger</Code>{" "}
        component to disable a tab.
      </Text>
      <PagePreviewCodeTabs
        preview={<TabsDisabledTabExample />}
        code={tabsDisabledTabCode}
      />
    </>
  );
}
