import { createFileRoute } from "@tanstack/react-router";
import { Heading } from "hygge-ui/heading";
import { Code, Text } from "hygge-ui/text";
import { PageHeader } from "app/components/page-header";
import { PagePreviewCodeTabs } from "app/components/page-preview-code-tabs";
import { AccordionBasicExample } from "examples/accordion/basic";
import accordionBasicCode from "examples/accordion/basic?raw";
import { AccordionExpandMultipleItemsExample } from "examples/accordion/expand-multiple-items";
import accordionExpandMultipleItemsCode from "examples/accordion/expand-multiple-items?raw";
import { AccordionDisabledItemExample } from "examples/accordion/disabled-item";
import accordionDisabledItemCode from "examples/accordion/disabled-item?raw";
import { AccordionWithAvatarExample } from "examples/accordion/with-avatar";
import accordionWithAvatarCode from "examples/accordion/with-avatar?raw";
import { AccordionWithSubtextExample } from "examples/accordion/with-subtext";
import accordionWithSubtextCode from "examples/accordion/with-subtext?raw";

export const Route = createFileRoute("/docs/components/accordion")({
  component: AccordionPage,
  head: () => ({
    meta: [
      {
        title: "Accordion | Hygge UI",
      },
    ],
  }),
});

function AccordionPage() {
  return (
    <>
      <PageHeader
        title="Accordion"
        description="Used to show and hide sections of related content on a page."
        githubLink="https://github.com/malcodeman/hygge-ui/blob/main/src/hygge-ui/accordion.tsx"
        className="mb-2"
        verified
      />
      <PagePreviewCodeTabs
        preview={<AccordionBasicExample />}
        code={accordionBasicCode}
      />
      <Heading level={2} className="mt-10 mb-2">
        Examples
      </Heading>
      <Heading level={3} size="lg" className="mb-2">
        Expand Multiple Items
      </Heading>
      <Text className="mb-2">
        Use the <Code>multiple</Code> prop to allow multiple items to be
        expanded at once.
      </Text>
      <PagePreviewCodeTabs
        preview={<AccordionExpandMultipleItemsExample />}
        code={accordionExpandMultipleItemsCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Disabled Item
      </Heading>
      <Text className="mb-2">
        Pass the <Code>disabled</Code> prop to any <Code>AccordionItem</Code> to
        prevent it from being expanded or collapsed.
      </Text>
      <PagePreviewCodeTabs
        preview={<AccordionDisabledItemExample />}
        code={accordionDisabledItemCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        With Avatar
      </Heading>
      <Text className="mb-2">
        Here&apos;s an example of composing an accordion with an avatar.
      </Text>
      <PagePreviewCodeTabs
        preview={<AccordionWithAvatarExample />}
        code={accordionWithAvatarCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        With Subtext
      </Heading>
      <Text className="mb-2">
        Here&apos;s an example of adding a subtext to an accordion item.
      </Text>
      <PagePreviewCodeTabs
        preview={<AccordionWithSubtextExample />}
        code={accordionWithSubtextCode}
      />
    </>
  );
}
