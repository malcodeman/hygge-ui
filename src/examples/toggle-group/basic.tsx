import { ToggleGroupItem, ToggleGroupRoot } from "hygge-ui/toggle-group";
import {
  LuAlignCenter,
  LuAlignLeft,
  LuAlignRight,
  LuAlignJustify,
} from "react-icons/lu";

export function ToggleGroupBasicExample() {
  return (
    <ToggleGroupRoot>
      <ToggleGroupItem value="left">
        <LuAlignLeft size={16} />
      </ToggleGroupItem>
      <ToggleGroupItem value="center">
        <LuAlignCenter size={16} />
      </ToggleGroupItem>
      <ToggleGroupItem value="right">
        <LuAlignRight size={16} />
      </ToggleGroupItem>
      <ToggleGroupItem value="justify">
        <LuAlignJustify size={16} />
      </ToggleGroupItem>
    </ToggleGroupRoot>
  );
}
