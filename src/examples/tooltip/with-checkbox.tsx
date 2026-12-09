import { Checkbox } from "hygge-ui/checkbox";
import { Tooltip } from "hygge-ui/tooltip";
import { useId } from "react";

export function TooltipWithCheckboxExample() {
  const checkboxId = useId();

  return (
    <Tooltip
      ids={{ trigger: checkboxId }}
      content="This is the tooltip content"
    >
      <Checkbox ids={{ root: checkboxId }} label="Welcome" />
    </Tooltip>
  );
}
