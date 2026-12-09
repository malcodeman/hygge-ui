import { Button } from "hygge-ui/button";
import { PopoverContent, PopoverRoot, PopoverTrigger } from "hygge-ui/popover";

export function PopoverOffsetExample() {
  return (
    <PopoverRoot positioning={{ offset: { crossAxis: 0, mainAxis: 0 } }}>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm">
          Click me
        </Button>
      </PopoverTrigger>
      <PopoverContent>
        This popover has a custom offset from its trigger
      </PopoverContent>
    </PopoverRoot>
  );
}
