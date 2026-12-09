import { Button } from "hygge-ui/button";
import { Tooltip } from "hygge-ui/tooltip";

export function TooltipOffsetExample() {
  return (
    <Tooltip
      positioning={{ offset: { mainAxis: 4, crossAxis: 4 } }}
      content="This is the tooltip content"
    >
      <Button variant="outline" size="sm">
        Hover me
      </Button>
    </Tooltip>
  );
}
