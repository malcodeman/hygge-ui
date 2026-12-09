import { Button } from "hygge-ui/button";
import {
  PopoverContent,
  PopoverDescription,
  PopoverRoot,
  PopoverTitle,
  PopoverTrigger,
} from "hygge-ui/popover";

export function PopoverLazyMountExample() {
  return (
    <PopoverRoot lazyMount unmountOnExit>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm">
          Click me
        </Button>
      </PopoverTrigger>
      <PopoverContent>
        <PopoverTitle>Naruto Form</PopoverTitle>
        <PopoverDescription>
          Naruto is a Japanese manga series written and illustrated by Masashi
          Kishimoto.
        </PopoverDescription>
      </PopoverContent>
    </PopoverRoot>
  );
}
