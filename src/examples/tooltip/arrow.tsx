import { Button } from "hygge-ui/button";
import { Tooltip } from "hygge-ui/tooltip";

export function TooltipArrowExample() {
  return (
    <Tooltip showArrow content="This is the tooltip content">
      <Button variant="outline" size="sm">
        Hover me
      </Button>
    </Tooltip>
  );
}
