import { Heading } from "hygge-ui/heading";
import { Code, Text } from "hygge-ui/text";
import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "app/components/page-header";
import { PagePreviewCodeTabs } from "app/components/page-preview-code-tabs";
import { ButtonBasicExample } from "examples/button/basic";
import buttonBasicCode from "examples/button/basic?raw";
import { ButtonSizesExample } from "examples/button/sizes";
import buttonSizesCode from "examples/button/sizes?raw";
import { ButtonVariantsExample } from "examples/button/variants";
import buttonVariantsCode from "examples/button/variants?raw";
import { ButtonIconExample } from "examples/button/icon";
import buttonIconCode from "examples/button/icon?raw";
import { ButtonDisabledExample } from "examples/button/disabled";
import buttonDisabledCode from "examples/button/disabled?raw";
import { ButtonLoadingExample } from "examples/button/loading";
import buttonLoadingCode from "examples/button/loading?raw";
import { ButtonSpinnerPlacementExample } from "examples/button/spinner-placement";
import buttonSpinnerPlacementCode from "examples/button/spinner-placement?raw";
import { ButtonGroupExample } from "examples/button/group";
import buttonGroupCode from "examples/button/group?raw";
import { ButtonGroupAttachedExample } from "examples/button/group-attached";
import buttonGroupAttachedCode from "examples/button/group-attached?raw";

export const Route = createFileRoute("/docs/components/button")({
  component: ButtonPage,
  head: () => ({
    meta: [
      {
        title: "Button | Hygge UI",
      },
    ],
  }),
});

function ButtonPage() {
  return (
    <>
      <PageHeader
        title="Button"
        description="Used to trigger an action or event."
        githubLink="https://github.com/malcodeman/hygge-ui/blob/main/src/hygge-ui/button.tsx"
        className="mb-2"
        verified
      />
      <PagePreviewCodeTabs
        preview={<ButtonBasicExample />}
        code={buttonBasicCode}
      />
      <Heading level={2} className="mt-10 mb-2">
        Examples
      </Heading>
      <Heading level={3} size="lg" className="mb-2">
        Sizes
      </Heading>
      <Text className="mb-2">
        Use the <Code>size</Code> prop to change the size of the button.
      </Text>
      <PagePreviewCodeTabs
        preview={<ButtonSizesExample />}
        code={buttonSizesCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Variants
      </Heading>
      <Text className="mb-2">
        Use the <Code>variant</Code> prop to change the visual style of the
        button.
      </Text>
      <PagePreviewCodeTabs
        preview={<ButtonVariantsExample />}
        code={buttonVariantsCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Icon
      </Heading>
      <Text className="mb-2">Use icons within a button.</Text>
      <PagePreviewCodeTabs
        preview={<ButtonIconExample />}
        code={buttonIconCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Disabled
      </Heading>
      <Text className="mb-2">
        Use the <Code>disabled</Code> prop to disable the button.
      </Text>
      <PagePreviewCodeTabs
        preview={<ButtonDisabledExample />}
        code={buttonDisabledCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Loading
      </Heading>
      <Text className="mb-2">
        Pass the <Code>loading</Code> and <Code>loadingText</Code> props to show
        a spinner and optional loading text.
      </Text>
      <PagePreviewCodeTabs
        preview={<ButtonLoadingExample />}
        code={buttonLoadingCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Spinner Placement
      </Heading>
      <Text className="mb-2">
        Use the <Code>spinnerPlacement</Code> prop to change the spinner’s
        position.
      </Text>
      <PagePreviewCodeTabs
        preview={<ButtonSpinnerPlacementExample />}
        code={buttonSpinnerPlacementCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Group
      </Heading>
      <Text className="mb-2">
        Use the <Code>ButtonGroup</Code> component to group buttons together.
        This component allows you pass common recipe properties to inner
        buttons.
      </Text>
      <PagePreviewCodeTabs
        className="mb-2"
        preview={<ButtonGroupExample />}
        code={buttonGroupCode}
      />
      <Text className="mb-2">
        To flush the buttons, pass the <Code>attached</Code> prop.
      </Text>
      <PagePreviewCodeTabs
        preview={<ButtonGroupAttachedExample />}
        code={buttonGroupAttachedCode}
      />
    </>
  );
}
