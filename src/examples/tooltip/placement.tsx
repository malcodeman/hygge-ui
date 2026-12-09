import { Button } from "hygge-ui/button";
import { Tooltip } from "hygge-ui/tooltip";

export function TooltipPlacementExample() {
  return (
    <Tooltip
      positioning={{ placement: "right-end" }}
      content="This is the tooltip content"
    >
      <Button variant="outline" size="sm">
        Hover me
      </Button>
    </Tooltip>
  );
}
