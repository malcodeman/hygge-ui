import { Button } from "hygge-ui/button";
import { LuX } from "react-icons/lu";
import {
  DialogBody,
  DialogCloseTrigger,
  DialogContent,
  DialogContext,
  DialogRoot,
  DialogTrigger,
} from "hygge-ui/dialog";
import { Text } from "hygge-ui/text";

export function DialogContextExample() {
  return (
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
              <Text>Dialog is open: {dialog.open ? "true" : "false"}</Text>
              <Text>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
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
    </DialogRoot>
  );
}
