import { Heading } from "hygge-ui/heading";
import { Code, Text } from "hygge-ui/text";
import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "app/components/page-header";
import { PagePreviewCodeTabs } from "app/components/page-preview-code-tabs";
import { DrawerBasicExample } from "examples/drawer/basic";
import drawerBasicCode from "examples/drawer/basic?raw";
import { DrawerSizesExample } from "examples/drawer/sizes";
import drawerSizesCode from "examples/drawer/sizes?raw";
import { DrawerContextExample } from "examples/drawer/context";
import drawerContextCode from "examples/drawer/context?raw";
import { DrawerPlacementExample } from "examples/drawer/placement";
import drawerPlacementCode from "examples/drawer/placement?raw";
import { DrawerInitialFocusExample } from "examples/drawer/initial-focus";
import drawerInitialFocusCode from "examples/drawer/initial-focus?raw";
import { DrawerHeaderActionsExample } from "examples/drawer/header-actions";
import drawerHeaderActionsCode from "examples/drawer/header-actions?raw";

export const Route = createFileRoute("/docs/components/drawer")({
  component: DrawerPage,
  head: () => ({
    meta: [
      {
        title: "Drawer | Hygge UI",
      },
    ],
  }),
});

function DrawerPage() {
  return (
    <>
      <PageHeader
        title="Drawer"
        description="Used to render a content that slides in from the side of the screen."
        githubLink="https://github.com/malcodeman/hygge-ui/blob/main/src/hygge-ui/drawer.tsx"
        className="mb-2"
        verified
      />
      <PagePreviewCodeTabs
        preview={<DrawerBasicExample />}
        code={drawerBasicCode}
      />
      <Heading level={2} className="mt-10 mb-2">
        Examples
      </Heading>
      <Heading level={3} size="lg" className="mb-2">
        Sizes
      </Heading>
      <Text className="mb-2">
        Use the <Code>size</Code> prop to change the size of the drawer
        component.
      </Text>
      <PagePreviewCodeTabs
        preview={<DrawerSizesExample />}
        code={drawerSizesCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Context
      </Heading>
      <Text className="mb-2">
        Use the <Code>DrawerContext</Code> component to access the drawer state
        and methods from outside the drawer.
      </Text>
      <PagePreviewCodeTabs
        preview={<DrawerContextExample />}
        code={drawerContextCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Placement
      </Heading>
      <Text className="mb-2">
        Use the <Code>placement</Code> prop to change the placement of the
        drawer component.
      </Text>
      <PagePreviewCodeTabs
        preview={<DrawerPlacementExample />}
        code={drawerPlacementCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Initial Focus
      </Heading>
      <Text className="mb-2">
        Use the <Code>initialFocusEl</Code> prop to set the initial focus of the
        drawer component.
      </Text>
      <PagePreviewCodeTabs
        preview={<DrawerInitialFocusExample />}
        code={drawerInitialFocusCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Header Actions
      </Heading>
      <Text className="mb-2">
        Here's an example of rendering actions in the header of the drawer
        component.
      </Text>
      <PagePreviewCodeTabs
        preview={<DrawerHeaderActionsExample />}
        code={drawerHeaderActionsCode}
      />
    </>
  );
}
