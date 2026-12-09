import { Button } from "hygge-ui/button";
import { PopoverContent, PopoverRoot, PopoverTrigger } from "hygge-ui/popover";

export function PopoverSameWidthExample() {
  return (
    <PopoverRoot positioning={{ sameWidth: true }}>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm" className="min-w-xs">
          Click me
        </Button>
      </PopoverTrigger>
      <PopoverContent>
        This popover has a custom offset from its trigger
      </PopoverContent>
    </PopoverRoot>
  );
}
