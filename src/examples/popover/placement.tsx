import { Button } from "hygge-ui/button";
import { PopoverContent, PopoverRoot, PopoverTrigger } from "hygge-ui/popover";

export function PopoverPlacementExample() {
  return (
    <PopoverRoot positioning={{ placement: "bottom-end" }}>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm">
          Click me
        </Button>
      </PopoverTrigger>
      <PopoverContent>Some content</PopoverContent>
    </PopoverRoot>
  );
}
