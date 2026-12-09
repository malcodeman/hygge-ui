import { ToggleGroupItem, ToggleGroupRoot } from "hygge-ui/toggle-group";
import { LuAlignCenter, LuAlignLeft, LuAlignRight } from "react-icons/lu";

export function ToggleGroupDisabledExample() {
  return (
    <ToggleGroupRoot disabled>
      <ToggleGroupItem value="left">
        <LuAlignLeft size={16} />
      </ToggleGroupItem>
      <ToggleGroupItem value="center">
        <LuAlignCenter size={16} />
      </ToggleGroupItem>
      <ToggleGroupItem value="right">
        <LuAlignRight size={16} />
      </ToggleGroupItem>
    </ToggleGroupRoot>
  );
}
