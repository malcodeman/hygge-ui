import { Button } from "hygge-ui/button";
import { Input } from "hygge-ui/input";
import {
  PopoverContent,
  PopoverDescription,
  PopoverRoot,
  PopoverTitle,
  PopoverTrigger,
} from "hygge-ui/popover";

export function PopoverBasicExample() {
  return (
    <PopoverRoot>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm">
          Click me
        </Button>
      </PopoverTrigger>
      <PopoverContent>
        <PopoverTitle>Naruto Form</PopoverTitle>
        <PopoverDescription className="my-4">
          Naruto is a Japanese manga series written and illustrated by Masashi
          Kishimoto.
        </PopoverDescription>
        <Input placeholder="Your fav. character" size="sm" />
      </PopoverContent>
    </PopoverRoot>
  );
}
