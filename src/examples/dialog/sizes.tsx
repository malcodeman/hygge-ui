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
import { Code, Text } from "hygge-ui/text";

const SIZES = ["xs", "sm", "md", "lg", "xl", "cover", "full"] as const;

export function DialogSizesExample() {
  return (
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
  );
}
