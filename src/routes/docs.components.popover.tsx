import { Heading } from "hygge-ui/heading";
import { Code, Text } from "hygge-ui/text";
import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "app/components/page-header";
import { PagePreviewCodeTabs } from "app/components/page-preview-code-tabs";
import { PopoverBasicExample } from "examples/popover/basic";
import popoverBasicCode from "examples/popover/basic?raw";
import { PopoverArrowExample } from "examples/popover/arrow";
import popoverArrowCode from "examples/popover/arrow?raw";
import { PopoverLazyMountExample } from "examples/popover/lazy-mount";
import popoverLazyMountCode from "examples/popover/lazy-mount?raw";
import { PopoverPlacementExample } from "examples/popover/placement";
import popoverPlacementCode from "examples/popover/placement?raw";
import { PopoverOffsetExample } from "examples/popover/offset";
import popoverOffsetCode from "examples/popover/offset?raw";
import { PopoverSameWidthExample } from "examples/popover/same-width";
import popoverSameWidthCode from "examples/popover/same-width?raw";
import { PopoverNestedPopoverExample } from "examples/popover/nested-popover";
import popoverNestedPopoverCode from "examples/popover/nested-popover?raw";
import { PopoverFormExample } from "examples/popover/form";
import popoverFormCode from "examples/popover/form?raw";

export const Route = createFileRoute("/docs/components/popover")({
  component: PopoverPage,
  head: () => ({
    meta: [
      {
        title: "Popover | Hygge UI",
      },
    ],
  }),
});

function PopoverPage() {
  return (
    <>
      <PageHeader
        title="Popover"
        description="Used to show detailed information inside a pop-up."
        githubLink="https://github.com/malcodeman/hygge-ui/blob/main/src/hygge-ui/popover.tsx"
        className="mb-2"
        verified
      />
      <PagePreviewCodeTabs
        preview={<PopoverBasicExample />}
        code={popoverBasicCode}
      />
      <Heading level={2} className="mt-10 mb-2">
        Examples
      </Heading>
      <Heading level={3} size="lg" className="mb-2">
        Arrow
      </Heading>
      <Text className="mb-2">
        Use the <Code>showArrow</Code> prop to show an arrow on the popover.
      </Text>
      <PagePreviewCodeTabs
        preview={<PopoverArrowExample />}
        code={popoverArrowCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Lazy Mount
      </Heading>
      <Text className="mb-2">
        Use the <Code>lazyMounted</Code> and/or <Code>unmountOnExit</Code> prop
        to defer the mounting of the popover content until it's opened.
      </Text>
      <PagePreviewCodeTabs
        preview={<PopoverLazyMountExample />}
        code={popoverLazyMountCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Placement
      </Heading>
      <Text className="mb-2">
        Use the <Code>positioning.placement</Code> prop to configure the
        underlying floating-ui positioning logic.
      </Text>
      <PagePreviewCodeTabs
        preview={<PopoverPlacementExample />}
        code={popoverPlacementCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Offset
      </Heading>
      <Text className="mb-2">
        Use the <Code>positioning.offset</Code> prop to configure the underlying
        floating-ui positioning logic.
      </Text>
      <PagePreviewCodeTabs
        preview={<PopoverOffsetExample />}
        code={popoverOffsetCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Same Width
      </Heading>
      <Text className="mb-2">
        Use the <Code>positioning.sameWidth</Code> prop to make the popover
        content the same width as the trigger.
      </Text>
      <PagePreviewCodeTabs
        preview={<PopoverSameWidthExample />}
        code={popoverSameWidthCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Nested Popover
      </Heading>
      <Text className="mb-2">
        When nesting floating elements like popover, select, menu, inside of the
        popover, avoid portalling them to the document's body.
      </Text>
      <PagePreviewCodeTabs
        preview={<PopoverNestedPopoverExample />}
        code={popoverNestedPopoverCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Form
      </Heading>
      <Text className="mb-2">
        Here&apos;s an example of a popover with a form inside.
      </Text>
      <PagePreviewCodeTabs
        preview={<PopoverFormExample />}
        code={popoverFormCode}
      />
    </>
  );
}
