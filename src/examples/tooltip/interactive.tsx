import { Button } from "hygge-ui/button";
import { Tooltip } from "hygge-ui/tooltip";

export function TooltipInteractiveExample() {
  return (
    <Tooltip interactive content="This is the tooltip content">
      <Button variant="outline" size="sm">
        Hover me
      </Button>
    </Tooltip>
  );
}
