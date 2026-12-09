import { Button } from "hygge-ui/button";
import { Tooltip } from "hygge-ui/tooltip";

export function TooltipDelayExample() {
  return (
    <Tooltip
      openDelay={500}
      closeDelay={100}
      content="This is the tooltip content"
    >
      <Button variant="outline" size="sm">
        Delay (open: 500ms, close: 100ms)
      </Button>
    </Tooltip>
  );
}
