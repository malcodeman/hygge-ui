import { Button } from "hygge-ui/button";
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

const PLACEMENTS = ["bottom", "top", "start", "end"] as const;

export function DrawerPlacementExample() {
  return (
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
    </div>
  );
}
