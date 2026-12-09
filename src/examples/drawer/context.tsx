import { Button } from "hygge-ui/button";
import { LuX } from "react-icons/lu";
import {
  DrawerBody,
  DrawerCloseTrigger,
  DrawerContent,
  DrawerContext,
  DrawerRoot,
  DrawerTrigger,
} from "hygge-ui/drawer";
import { Text } from "hygge-ui/text";

export function DrawerContextExample() {
  return (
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
              <Text>Drawer is open: {drawer.open ? "true" : "false"}</Text>
              <Text>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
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
    </DrawerRoot>
  );
}
