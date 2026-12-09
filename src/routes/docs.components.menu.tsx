import { Heading } from "hygge-ui/heading";
import { Code, Text } from "hygge-ui/text";
import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "app/components/page-header";
import { PagePreviewCodeTabs } from "app/components/page-preview-code-tabs";
import { MenuBasicExample } from "examples/menu/basic";
import menuBasicCode from "examples/menu/basic?raw";
import { MenuArrowExample } from "examples/menu/arrow";
import menuArrowCode from "examples/menu/arrow?raw";
import { MenuContextMenuExample } from "examples/menu/context-menu";
import menuContextMenuCode from "examples/menu/context-menu?raw";
import { MenuGroupExample } from "examples/menu/group";
import menuGroupCode from "examples/menu/group?raw";
import { MenuSubmenuExample } from "examples/menu/submenu";
import menuSubmenuCode from "examples/menu/submenu?raw";
import { MenuLinksExample } from "examples/menu/links";
import menuLinksCode from "examples/menu/links?raw";
import { MenuPlacementExample } from "examples/menu/placement";
import menuPlacementCode from "examples/menu/placement?raw";
import { MenuAvatarExample } from "examples/menu/avatar";
import menuAvatarCode from "examples/menu/avatar?raw";

export const Route = createFileRoute("/docs/components/menu")({
  component: MenuPage,
  head: () => ({
    meta: [
      {
        title: "Menu | Hygge UI",
      },
    ],
  }),
});

function MenuPage() {
  return (
    <>
      <PageHeader
        title="Menu"
        description="Used to create an accessible dropdown menu."
        githubLink="https://github.com/malcodeman/hygge-ui/blob/main/src/hygge-ui/menu.tsx"
        className="mb-2"
        verified
      />
      <PagePreviewCodeTabs
        preview={<MenuBasicExample />}
        code={menuBasicCode}
      />
      <Heading level={2} className="mt-10 mb-2">
        Examples
      </Heading>
      <Heading level={3} size="lg" className="mb-2">
        Arrow
      </Heading>
      <Text className="mb-2">
        Use the <Code>showArrow</Code> prop to show an arrow on the menu.
      </Text>
      <PagePreviewCodeTabs
        preview={<MenuArrowExample />}
        code={menuArrowCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Context Menu
      </Heading>
      <Text className="mb-2">
        Use the <Code>MenuContextTrigger</Code> component to create a context
        menu.
      </Text>
      <PagePreviewCodeTabs
        preview={<MenuContextMenuExample />}
        code={menuContextMenuCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Group
      </Heading>
      <Text className="mb-2">
        Use the <Code>MenuItemGroup</Code> component to group related menu
        items.
      </Text>
      <PagePreviewCodeTabs
        preview={<MenuGroupExample />}
        code={menuGroupCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Submenu
      </Heading>
      <Text className="mb-2">
        Here&apos;s an example of how to create a submenu.
      </Text>
      <PagePreviewCodeTabs
        preview={<MenuSubmenuExample />}
        code={menuSubmenuCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Links
      </Heading>
      <Text className="mb-2">
        Pass the <Code>asChild</Code> prop to the <Code>MenuItem</Code>{" "}
        component to render a link.
      </Text>
      <PagePreviewCodeTabs
        preview={<MenuLinksExample />}
        code={menuLinksCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Placement
      </Heading>
      <Text className="mb-2">
        Use the <Code>placement</Code> prop to control the placement of the
        menu.
      </Text>
      <PagePreviewCodeTabs
        preview={<MenuPlacementExample />}
        code={menuPlacementCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Avatar
      </Heading>
      <Text className="mb-2">
        Here&apos;s an example that composes the <Code>Menu</Code> with the{" "}
        <Code>Avatar</Code> component to display a menu underneath an avatar.
      </Text>
      <PagePreviewCodeTabs
        preview={<MenuAvatarExample />}
        code={menuAvatarCode}
      />
    </>
  );
}
