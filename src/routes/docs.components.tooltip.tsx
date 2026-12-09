import { Heading } from "hygge-ui/heading";
import { Code, Text } from "hygge-ui/text";
import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "app/components/page-header";
import { PagePreviewCodeTabs } from "app/components/page-preview-code-tabs";
import { TooltipBasicExample } from "examples/tooltip/basic";
import tooltipBasicCode from "examples/tooltip/basic?raw";
import { TooltipArrowExample } from "examples/tooltip/arrow";
import tooltipArrowCode from "examples/tooltip/arrow?raw";
import { TooltipPlacementExample } from "examples/tooltip/placement";
import tooltipPlacementCode from "examples/tooltip/placement?raw";
import { TooltipOffsetExample } from "examples/tooltip/offset";
import tooltipOffsetCode from "examples/tooltip/offset?raw";
import { TooltipDelayExample } from "examples/tooltip/delay";
import tooltipDelayCode from "examples/tooltip/delay?raw";
import { TooltipInteractiveExample } from "examples/tooltip/interactive";
import tooltipInteractiveCode from "examples/tooltip/interactive?raw";
import { TooltipDisableExample } from "examples/tooltip/disable";
import tooltipDisableCode from "examples/tooltip/disable?raw";
import { TooltipWithAvatarExample } from "examples/tooltip/with-avatar";
import tooltipWithAvatarCode from "examples/tooltip/with-avatar?raw";
import { TooltipWithCheckboxExample } from "examples/tooltip/with-checkbox";
import tooltipWithCheckboxCode from "examples/tooltip/with-checkbox?raw";

export const Route = createFileRoute("/docs/components/tooltip")({
  component: TooltipPage,
  head: () => ({
    meta: [
      {
        title: "Tooltip | Hygge UI",
      },
    ],
  }),
});

function TooltipPage() {
  return (
    <>
      <PageHeader
        title="Tooltip"
        description="Used to display additional information when a user hovers over an element."
        githubLink="https://github.com/malcodeman/hygge-ui/blob/main/src/hygge-ui/tooltip.tsx"
        className="mb-2"
        verified
      />
      <PagePreviewCodeTabs
        preview={<TooltipBasicExample />}
        code={tooltipBasicCode}
      />
      <Heading level={2} className="mt-10 mb-2">
        Examples
      </Heading>
      <Heading level={3} size="lg" className="mb-2">
        Arrow
      </Heading>
      <Text className="mb-2">
        Use the <Code>showArrow</Code> prop to show an arrow on the tooltip.
      </Text>
      <PagePreviewCodeTabs
        preview={<TooltipArrowExample />}
        code={tooltipArrowCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Placement
      </Heading>
      <Text className="mb-2">
        Use the <Code>positioning.placement</Code> prop to change the position
        of the tooltip.
      </Text>
      <PagePreviewCodeTabs
        preview={<TooltipPlacementExample />}
        code={tooltipPlacementCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Offset
      </Heading>
      <Text className="mb-2">
        Use the <Code>positioning.offset</Code> prop to change the offset of the
        tooltip.
      </Text>
      <PagePreviewCodeTabs
        preview={<TooltipOffsetExample />}
        code={tooltipOffsetCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Delay
      </Heading>
      <Text className="mb-2">
        Use the <Code>openDelay</Code> and <Code>closeDelay</Code> prop to
        change the delay of the tooltip.
      </Text>
      <PagePreviewCodeTabs
        preview={<TooltipDelayExample />}
        code={tooltipDelayCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Interactive
      </Heading>
      <Text className="mb-2">
        Use the <Code>interactive</Code> prop to keep the tooltip open when
        interacting with its content.
      </Text>
      <PagePreviewCodeTabs
        preview={<TooltipInteractiveExample />}
        code={tooltipInteractiveCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Disable
      </Heading>
      <Text className="mb-2">
        Use the <Code>disabled</Code> prop to disable the tooltip. When
        disabled, the tooltip will not be shown.
      </Text>
      <PagePreviewCodeTabs
        preview={<TooltipDisableExample />}
        code={tooltipDisableCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        With Avatar
      </Heading>
      <Text className="mb-2">
        Here&apos;s an example of how to use the <Code>Tooltip</Code>
        with an
        <Code>Avatar</Code> component.
      </Text>
      <PagePreviewCodeTabs
        preview={<TooltipWithAvatarExample />}
        code={tooltipWithAvatarCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        With Checkbox
      </Heading>
      <Text className="mb-2">
        Here&apos;s an example of how to use the <Code>Tooltip</Code>
        with a<Code>Checkbox</Code> component.
      </Text>
      <PagePreviewCodeTabs
        preview={<TooltipWithCheckboxExample />}
        code={tooltipWithCheckboxCode}
      />
    </>
  );
}
