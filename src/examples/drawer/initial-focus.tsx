import { useRef } from "react";
import { Button } from "hygge-ui/button";
import { Input } from "hygge-ui/input";
import { LuX } from "react-icons/lu";
import {
  DrawerActionTrigger,
  DrawerBody,
  DrawerCloseTrigger,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerRoot,
  DrawerTitle,
  DrawerTrigger,
} from "hygge-ui/drawer";
import { Text } from "hygge-ui/text";

export function DrawerInitialFocusExample() {
  const initialFocusRef = useRef<HTMLInputElement>(null);

  return (
    <DrawerRoot initialFocusEl={() => initialFocusRef.current}>
      <DrawerTrigger asChild>
        <Button variant="outline" size="sm">
          Open Drawer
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
          <div className="mt-5 flex flex-col gap-2">
            <Input defaultValue="Naruto" placeholder="First name" />
            <Input ref={initialFocusRef} placeholder="Email" />
          </div>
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
  );
}
