import { Button } from "hygge-ui/button";
import { PopoverContent, PopoverRoot, PopoverTrigger } from "hygge-ui/popover";
import { Text } from "hygge-ui/text";

export function PopoverNestedPopoverExample() {
  return (
    <PopoverRoot>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm">
          Click me
        </Button>
      </PopoverTrigger>
      <PopoverContent>
        <Text className="mb-4">
          Naruto is a Japanese manga series written and illustrated by Masashi
          Kishimoto.
        </Text>
        <PopoverRoot>
          <PopoverTrigger asChild>
            <Button variant="outline" size="xs">
              Open Nested Popover
            </Button>
          </PopoverTrigger>
          <PopoverContent>Some nested popover content</PopoverContent>
        </PopoverRoot>
      </PopoverContent>
    </PopoverRoot>
  );
}
