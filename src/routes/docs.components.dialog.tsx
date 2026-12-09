import { Heading } from "hygge-ui/heading";
import { Code, Text } from "hygge-ui/text";
import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "app/components/page-header";
import { PagePreviewCodeTabs } from "app/components/page-preview-code-tabs";
import { DialogBasicExample } from "examples/dialog/basic";
import dialogBasicCode from "examples/dialog/basic?raw";
import { DialogSizesExample } from "examples/dialog/sizes";
import dialogSizesCode from "examples/dialog/sizes?raw";
import { DialogPlacementExample } from "examples/dialog/placement";
import dialogPlacementCode from "examples/dialog/placement?raw";
import { DialogContextExample } from "examples/dialog/context";
import dialogContextCode from "examples/dialog/context?raw";
import { DialogInitialFocusExample } from "examples/dialog/initial-focus";
import dialogInitialFocusCode from "examples/dialog/initial-focus?raw";

export const Route = createFileRoute("/docs/components/dialog")({
  component: DialogPage,
  head: () => ({
    meta: [
      {
        title: "Dialog | Hygge UI",
      },
    ],
  }),
});

function DialogPage() {
  return (
    <>
      <PageHeader
        title="Dialog"
        description="Used to display a dialog prompt."
        githubLink="https://github.com/malcodeman/hygge-ui/blob/main/src/hygge-ui/dialog.tsx"
        className="mb-2"
        verified
      />
      <PagePreviewCodeTabs
        preview={<DialogBasicExample />}
        code={dialogBasicCode}
      />
      <Heading level={2} className="mt-10 mb-2">
        Examples
      </Heading>
      <Heading level={3} size="lg" className="mb-2">
        Sizes
      </Heading>
      <Text className="mb-2">
        Use the <Code>size</Code> prop to change the size of the dialog
        component.
      </Text>
      <PagePreviewCodeTabs
        preview={<DialogSizesExample />}
        code={dialogSizesCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Placement
      </Heading>
      <Text className="mb-2">
        Use the <Code>placement</Code> prop to change the placement of the
        dialog component.
      </Text>
      <PagePreviewCodeTabs
        preview={<DialogPlacementExample />}
        code={dialogPlacementCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Context
      </Heading>
      <Text className="mb-2">
        Use the <Code>DialogContext</Code> component to access the dialog state
        and methods from outside the dialog.
      </Text>
      <PagePreviewCodeTabs
        preview={<DialogContextExample />}
        code={dialogContextCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Initial Focus
      </Heading>
      <Text className="mb-2">
        Use the <Code>initialFocusEl</Code> prop to set the initial focus of the
        dialog component.
      </Text>
      <PagePreviewCodeTabs
        preview={<DialogInitialFocusExample />}
        code={dialogInitialFocusCode}
      />
    </>
  );
}
