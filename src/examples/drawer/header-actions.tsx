import { Button, ButtonGroup } from "hygge-ui/button";
import { LuX } from "react-icons/lu";
import {
  DrawerActionTrigger,
  DrawerBody,
  DrawerCloseTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerRoot,
  DrawerTitle,
  DrawerTrigger,
} from "hygge-ui/drawer";
import { Text } from "hygge-ui/text";

export function DrawerHeaderActionsExample() {
  return (
    <DrawerRoot size="md">
      <DrawerTrigger asChild>
        <Button variant="outline" size="sm">
          Open Drawer
        </Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader className="flex items-center gap-2">
          <DrawerCloseTrigger asChild className="static">
            <Button variant="ghost">
              <LuX size={16} />
            </Button>
          </DrawerCloseTrigger>
          <DrawerTitle className="flex-1">Drawer Title</DrawerTitle>
          <ButtonGroup>
            <DrawerActionTrigger asChild>
              <Button variant="outline">Cancel</Button>
            </DrawerActionTrigger>
            <Button>Save</Button>
          </ButtonGroup>
        </DrawerHeader>
        <DrawerBody>
          <Text>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </Text>
        </DrawerBody>
      </DrawerContent>
    </DrawerRoot>
  );
}
