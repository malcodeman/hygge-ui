import { useRef } from "react";
import { Button } from "hygge-ui/button";
import { Input } from "hygge-ui/input";
import { LuX } from "react-icons/lu";
import {
  DialogActionTrigger,
  DialogBody,
  DialogCloseTrigger,
  DialogContent,
  DialogContext,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogRoot,
  DialogTitle,
  DialogTrigger,
} from "hygge-ui/dialog";
import { Heading } from "hygge-ui/heading";
import { Code, Text } from "hygge-ui/text";
import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "app/components/page-header";
import { PagePreviewCodeTabs } from "app/components/page-preview-code-tabs";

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

const SIZES = ["xs", "sm", "md", "lg", "xl", "cover", "full"] as const;
const PLACEMENTS = ["top", "center", "bottom"] as const;

function DialogPage() {
  const initialFocusRef = useRef<HTMLInputElement>(null);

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
        preview={
          <DialogRoot>
            <DialogTrigger asChild>
              <Button variant="outline">Open Dialog</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Dialog Title</DialogTitle>
              </DialogHeader>
              <DialogBody>
                <DialogDescription>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </DialogDescription>
              </DialogBody>
              <DialogFooter>
                <DialogActionTrigger asChild>
                  <Button variant="outline">Cancel</Button>
                </DialogActionTrigger>
                <Button>Save</Button>
              </DialogFooter>
              <DialogCloseTrigger asChild>
                <Button variant="ghost">
                  <LuX size={16} />
                </Button>
              </DialogCloseTrigger>
            </DialogContent>
          </DialogRoot>
        }
        code={`<DialogRoot>
  <DialogTrigger asChild>
    <Button variant="outline">Open Dialog</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Dialog Title</DialogTitle>
    </DialogHeader>
    <DialogBody>
      <DialogDescription>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
        do eiusmod tempor incididunt ut labore et dolore magna aliqua.
      </DialogDescription>
    </DialogBody>
    <DialogFooter>
      <DialogActionTrigger asChild>
        <Button variant="outline">Cancel</Button>
      </DialogActionTrigger>
      <Button>Save</Button>
    </DialogFooter>
    <DialogCloseTrigger asChild>
      <Button variant="ghost">
        <LuX size={16} />
      </Button>
    </DialogCloseTrigger>
  </DialogContent>
</DialogRoot>`}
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
        preview={
          <div className="flex flex-wrap gap-2">
            {SIZES.map((size) => (
              <DialogRoot key={size} size={size}>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm">
                    Open ({size})
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Dialog Title</DialogTitle>
                  </DialogHeader>
                  <DialogBody>
                    <Text>
                      Press the <Code>esc</Code> key to close the dialog.
                    </Text>
                  </DialogBody>
                  <DialogFooter>
                    <DialogActionTrigger asChild>
                      <Button variant="outline">Cancel</Button>
                    </DialogActionTrigger>
                    <Button>Save</Button>
                  </DialogFooter>
                  <DialogCloseTrigger asChild>
                    <Button variant="ghost">
                      <LuX size={16} />
                    </Button>
                  </DialogCloseTrigger>
                </DialogContent>
              </DialogRoot>
            ))}
          </div>
        }
        code={`<div className="flex flex-wrap gap-2">
  {["xs", "sm", "md", "lg", "xl", "cover", "full"].map((size) => (
    <DialogRoot key={size} size={size}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          Open ({size})
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Dialog Title</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <Text>
            Press the <Code>esc</Code> key to close the dialog.
          </Text>
        </DialogBody>
        <DialogFooter>
          <DialogActionTrigger asChild>
            <Button variant="outline">Cancel</Button>
          </DialogActionTrigger>
          <Button>Save</Button>
        </DialogFooter>
        <DialogCloseTrigger asChild>
          <Button variant="ghost">
            <LuX size={16} />
          </Button>
        </DialogCloseTrigger>
      </DialogContent>
    </DialogRoot>
  ))}
</div>`}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Placement
      </Heading>
      <Text className="mb-2">
        Use the <Code>placement</Code> prop to change the placement of the
        dialog component.
      </Text>
      <PagePreviewCodeTabs
        preview={
          <div className="flex flex-wrap gap-2">
            {PLACEMENTS.map((placement) => (
              <DialogRoot key={placement} placement={placement}>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm">
                    Open ({placement})
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Dialog Title</DialogTitle>
                  </DialogHeader>
                  <DialogBody>
                    <Text>
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                      Sed do eiusmod tempor incididunt ut labore et dolore magna
                      aliqua.
                    </Text>
                  </DialogBody>
                  <DialogFooter>
                    <DialogActionTrigger asChild>
                      <Button variant="outline">Cancel</Button>
                    </DialogActionTrigger>
                    <Button>Save</Button>
                  </DialogFooter>
                  <DialogCloseTrigger asChild>
                    <Button variant="ghost">
                      <LuX size={16} />
                    </Button>
                  </DialogCloseTrigger>
                </DialogContent>
              </DialogRoot>
            ))}
          </div>
        }
        code={`<div className="flex flex-wrap gap-2">
  {["top", "center", "bottom"].map((placement) => (
    <DialogRoot key={placement} placement={placement}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          Open ({placement})
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Dialog Title</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <Text>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </Text>
        </DialogBody>
        <DialogFooter>
          <DialogActionTrigger asChild>
            <Button variant="outline">Cancel</Button>
          </DialogActionTrigger>
          <Button>Save</Button>
        </DialogFooter>
        <DialogCloseTrigger asChild>
          <Button variant="ghost">
            <LuX size={16} />
          </Button>
        </DialogCloseTrigger>
      </DialogContent>
    </DialogRoot>
  ))}
</div>`}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Context
      </Heading>
      <Text className="mb-2">
        Use the <Code>DialogContext</Code> component to access the dialog state
        and methods from outside the dialog.
      </Text>
      <PagePreviewCodeTabs
        preview={
          <DialogRoot>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm">
                Open Dialog
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogContext>
                {(dialog) => (
                  <DialogBody className="space-y-3 pt-6">
                    <Text>
                      Dialog is open: {dialog.open ? "true" : "false"}
                    </Text>
                    <Text>
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                      Sed do eiusmod tempor incididunt ut labore et dolore magna
                      aliqua.
                    </Text>
                    <Button
                      variant="outline"
                      onClick={() => dialog.setOpen(false)}
                    >
                      Close
                    </Button>
                  </DialogBody>
                )}
              </DialogContext>
              <DialogCloseTrigger asChild>
                <Button variant="ghost">
                  <LuX size={16} />
                </Button>
              </DialogCloseTrigger>
            </DialogContent>
          </DialogRoot>
        }
        code={`<DialogRoot>
  <DialogTrigger asChild>
    <Button variant="outline" size="sm">
      Open Dialog
    </Button>
  </DialogTrigger>
  <DialogContent>
    <DialogContext>
      {(dialog) => (
        <DialogBody className="space-y-3 pt-6">
          <Text>Dialog is open: {dialog.open ? "true" : "false"}</Text>
          <Text>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Sed do eiusmod tempor incididunt ut labore et dolore magna
            aliqua.
          </Text>
          <Button variant="outline" onClick={() => dialog.setOpen(false)}>
            Close
          </Button>
        </DialogBody>
      )}
    </DialogContext>
    <DialogCloseTrigger asChild>
      <Button variant="ghost">
        <LuX size={16} />
      </Button>
    </DialogCloseTrigger>
  </DialogContent>
</DialogRoot>`}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Initial Focus
      </Heading>
      <Text className="mb-2">
        Use the <Code>initialFocusEl</Code> prop to set the initial focus of the
        dialog component.
      </Text>
      <PagePreviewCodeTabs
        preview={
          <DialogRoot initialFocusEl={() => initialFocusRef.current}>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm">
                Open Dialog
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Dialog Title</DialogTitle>
              </DialogHeader>
              <DialogBody>
                <Text>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </Text>
                <div className="mt-5 flex flex-col gap-2">
                  <Input defaultValue="Naruto" placeholder="First name" />
                  <Input ref={initialFocusRef} placeholder="Email" />
                </div>
              </DialogBody>
              <DialogFooter>
                <DialogActionTrigger asChild>
                  <Button variant="outline">Cancel</Button>
                </DialogActionTrigger>
                <Button>Save</Button>
              </DialogFooter>
              <DialogCloseTrigger asChild>
                <Button variant="ghost">
                  <LuX size={16} />
                </Button>
              </DialogCloseTrigger>
            </DialogContent>
          </DialogRoot>
        }
        code={`const ref = useRef<HTMLInputElement>(null);

return (
  <DialogRoot initialFocusEl={() => ref.current}>
    <DialogTrigger asChild>
      <Button variant="outline" size="sm">
        Open Dialog
      </Button>
    </DialogTrigger>
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Dialog Title</DialogTitle>
      </DialogHeader>
      <DialogBody>
        <Text>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </Text>
        <div className="mt-5 flex flex-col gap-2">
          <Input defaultValue="Naruto" placeholder="First name" />
          <Input ref={ref} placeholder="Email" />
        </div>
      </DialogBody>
      <DialogFooter>
        <DialogActionTrigger asChild>
          <Button variant="outline">Cancel</Button>
        </DialogActionTrigger>
        <Button>Save</Button>
      </DialogFooter>
      <DialogCloseTrigger asChild>
        <Button variant="ghost">
          <LuX size={16} />
        </Button>
      </DialogCloseTrigger>
    </DialogContent>
  </DialogRoot>
);`}
      />
    </>
  );
}
