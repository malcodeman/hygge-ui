import { useRef } from "react";
import { Button } from "hygge-ui/button";
import { Input } from "hygge-ui/input";
import { LuX } from "react-icons/lu";
import {
  DialogActionTrigger,
  DialogBody,
  DialogCloseTrigger,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogRoot,
  DialogTitle,
  DialogTrigger,
} from "hygge-ui/dialog";
import { Text } from "hygge-ui/text";

export function DialogInitialFocusExample() {
  const initialFocusRef = useRef<HTMLInputElement>(null);

  return (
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
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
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
  );
}
