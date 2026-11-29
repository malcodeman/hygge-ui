import { Button } from "hygge-ui/button";
import { LuX } from "react-icons/lu";
import {
  DrawerActionTrigger,
  DrawerBody,
  DrawerCloseTrigger,
  DrawerContent,
  DrawerContext,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerRoot,
  DrawerTitle,
  DrawerTrigger,
} from "hygge-ui/drawer";
import { Heading } from "hygge-ui/heading";
import { Code, Text } from "hygge-ui/text";
import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "app/components/page-header";
import { PagePreviewCodeTabs } from "app/components/page-preview-code-tabs";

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

const SIZES = ["xs", "sm", "md", "lg", "xl", "full"] as const;
const PLACEMENTS = ["bottom", "top", "start", "end"] as const;

function DrawerPage() {
  return (
    <>
      <PageHeader
        title="Drawer"
        description="Used to render a content that slides in from the side of the screen."
        githubLink="https://github.com/malcodeman/hygge-ui/blob/main/src/hygge-ui/drawer.tsx"
        className="mb-2"
      />
      <PagePreviewCodeTabs
        preview={
          <DrawerRoot>
            <DrawerTrigger asChild>
              <Button variant="outline">Open drawer</Button>
            </DrawerTrigger>
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle>Drawer Title</DrawerTitle>
              </DrawerHeader>
              <DrawerBody>
                <DrawerDescription>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </DrawerDescription>
              </DrawerBody>
              <DrawerFooter>
                <DrawerActionTrigger asChild>
                  <Button variant="outline">Cancel</Button>
                </DrawerActionTrigger>
                <Button>Save</Button>
              </DrawerFooter>
              <DrawerCloseTrigger asChild>
                <Button variant="ghost">
                  <LuX size={16} />
                </Button>
              </DrawerCloseTrigger>
            </DrawerContent>
          </DrawerRoot>
        }
        code={`<DrawerRoot>
  <DrawerTrigger asChild>
    <Button variant="outline">Open drawer</Button>
  </DrawerTrigger>
  <DrawerContent>
    <DrawerHeader>
      <DrawerTitle>Drawer Title</DrawerTitle>
    </DrawerHeader>
    <DrawerBody>
      <DrawerDescription>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
        do eiusmod tempor incididunt ut labore et dolore magna aliqua.
      </DrawerDescription>
    </DrawerBody>
    <DrawerFooter>
      <DrawerActionTrigger asChild>
        <Button variant="outline">Cancel</Button>
      </DrawerActionTrigger>
      <Button>Save</Button>
    </DrawerFooter>
    <DrawerCloseTrigger asChild>
      <Button variant="ghost">
        <LuX size={16} />
      </Button>
    </DrawerCloseTrigger>
  </DrawerContent>
</DrawerRoot>`}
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
        preview={
          <div className="flex flex-wrap gap-2">
            {SIZES.map((size) => (
              <DrawerRoot key={size} size={size}>
                <DrawerTrigger asChild>
                  <Button variant="outline" size="sm">
                    Open ({size})
                  </Button>
                </DrawerTrigger>
                <DrawerContent>
                  <DrawerHeader>
                    <DrawerTitle>Drawer Title</DrawerTitle>
                  </DrawerHeader>
                  <DrawerBody>
                    <Text>
                      Press the <Code>esc</Code> key to close the drawer.
                    </Text>
                  </DrawerBody>
                  <DrawerFooter>
                    <DrawerActionTrigger asChild>
                      <Button variant="outline">Cancel</Button>
                    </DrawerActionTrigger>
                    <Button>Save</Button>
                  </DrawerFooter>
                  <DrawerCloseTrigger asChild>
                    <Button variant="ghost">
                      <LuX size={16} />
                    </Button>
                  </DrawerCloseTrigger>
                </DrawerContent>
              </DrawerRoot>
            ))}
          </div>
        }
        code={`<div className="flex flex-wrap gap-2">
  {["xs", "sm", "md", "lg", "xl", "full"].map((size) => (
    <DrawerRoot key={size} size={size}>
      <DrawerTrigger asChild>
        <Button variant="outline" size="sm">
          Open ({size})
        </Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Drawer Title</DrawerTitle>
        </DrawerHeader>
        <DrawerBody>
          <Text>
            Press the <Code>esc</Code> key to close the drawer.
          </Text>
        </DrawerBody>
        <DrawerFooter>
          <DrawerActionTrigger asChild>
            <Button variant="outline">Cancel</Button>
          </DrawerActionTrigger>
          <Button>Save</Button>
        </DrawerFooter>
        <DrawerCloseTrigger asChild>
          <Button variant="ghost">
            <LuX size={16} />
          </Button>
        </DrawerCloseTrigger>
      </DrawerContent>
    </DrawerRoot>
  ))}
</div>`}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Context
      </Heading>
      <Text className="mb-2">
        Use the <Code>DrawerContext</Code> component to access the drawer state
        and methods from outside the drawer.
      </Text>
      <PagePreviewCodeTabs
        preview={
          <DrawerRoot>
            <DrawerTrigger asChild>
              <Button variant="outline" size="sm">
                Open Drawer
              </Button>
            </DrawerTrigger>
            <DrawerContent>
              <DrawerContext>
                {(drawer) => (
                  <DrawerBody className="space-y-3 pt-6">
                    <Text>
                      Drawer is open: {drawer.open ? "true" : "false"}
                    </Text>
                    <Text>
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                      Sed do eiusmod tempor incididunt ut labore et dolore magna
                      aliqua.
                    </Text>
                    <Button
                      variant="outline"
                      onClick={() => drawer.setOpen(false)}
                    >
                      Close
                    </Button>
                  </DrawerBody>
                )}
              </DrawerContext>
              <DrawerCloseTrigger asChild>
                <Button variant="ghost">
                  <LuX size={16} />
                </Button>
              </DrawerCloseTrigger>
            </DrawerContent>
          </DrawerRoot>
        }
        code={`<DrawerRoot>
  <DrawerTrigger asChild>
    <Button variant="outline" size="sm">
      Open Drawer
    </Button>
  </DrawerTrigger>
  <DrawerContent>
    <DrawerContext>
      {(drawer) => (
        <DrawerBody className="space-y-3 pt-6">
          <Text>Drawer is open: {drawer.open ? "true" : "false"}</Text>
          <Text>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Sed do eiusmod tempor incididunt ut labore et dolore magna
            aliqua.
          </Text>
          <Button variant="outline" onClick={() => drawer.setOpen(false)}>
            Close
          </Button>
        </DrawerBody>
      )}
    </DrawerContext>
    <DrawerCloseTrigger asChild>
      <Button variant="ghost">
        <LuX size={16} />
      </Button>
    </DrawerCloseTrigger>
  </DrawerContent>
</DrawerRoot>`}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Placement
      </Heading>
      <Text className="mb-2">
        Use the <Code>placement</Code> prop to change the placement of the
        drawer component.
      </Text>
      <PagePreviewCodeTabs
        preview={
          <div className="flex flex-wrap gap-2">
            {PLACEMENTS.map((placement) => (
              <DrawerRoot key={placement} placement={placement}>
                <DrawerTrigger asChild>
                  <Button variant="outline" size="sm">
                    Open ({placement})
                  </Button>
                </DrawerTrigger>
                <DrawerContent>
                  <DrawerHeader>
                    <DrawerTitle>Drawer Title</DrawerTitle>
                  </DrawerHeader>
                  <DrawerBody>
                    <Text>
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                      Sed do eiusmod tempor incididunt ut labore et dolore magna
                      aliqua.
                    </Text>
                  </DrawerBody>
                  <DrawerFooter>
                    <DrawerActionTrigger asChild>
                      <Button variant="outline">Cancel</Button>
                    </DrawerActionTrigger>
                    <Button>Save</Button>
                  </DrawerFooter>
                  <DrawerCloseTrigger asChild>
                    <Button variant="ghost">
                      <LuX size={16} />
                    </Button>
                  </DrawerCloseTrigger>
                </DrawerContent>
              </DrawerRoot>
            ))}
          </div>
        }
        code={`<div className="flex flex-wrap gap-2">
  {["bottom", "top", "start", "end"].map((placement) => (
    <DrawerRoot key={placement} placement={placement}>
      <DrawerTrigger asChild>
        <Button variant="outline" size="sm">
          Open ({placement})
        </Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Drawer Title</DrawerTitle>
        </DrawerHeader>
        <DrawerBody>
          <Text>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </Text>
        </DrawerBody>
        <DrawerFooter>
          <DrawerActionTrigger asChild>
            <Button variant="outline">Cancel</Button>
          </DrawerActionTrigger>
          <Button>Save</Button>
        </DrawerFooter>
        <DrawerCloseTrigger asChild>
          <Button variant="ghost">
            <LuX size={16} />
          </Button>
        </DrawerCloseTrigger>
      </DrawerContent>
    </DrawerRoot>
  ))}
</div>`}
      />
    </>
  );
}
