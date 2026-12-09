import { Button } from "hygge-ui/button";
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

const PLACEMENTS = ["top", "center", "bottom"] as const;

export function DialogPlacementExample() {
  return (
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
    </div>
  );
}
