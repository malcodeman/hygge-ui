import { Button, ButtonGroup } from "hygge-ui/button";
import { LuChevronDown } from "react-icons/lu";

export function ButtonGroupAttachedExample() {
  return (
    <ButtonGroup size="sm" variant="outline" attached>
      <Button variant="outline">Button</Button>
      <Button variant="outline">
        <LuChevronDown size={16} />
      </Button>
    </ButtonGroup>
  );
}
