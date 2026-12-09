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
import { Code, Text } from "hygge-ui/text";

const SIZES = ["xs", "sm", "md", "lg", "xl", "full"] as const;

export function DrawerSizesExample() {
  return (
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
  );
}
