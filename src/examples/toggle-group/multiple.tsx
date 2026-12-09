import { ToggleGroupItem, ToggleGroupRoot } from "hygge-ui/toggle-group";
import { LuBold, LuItalic, LuUnderline } from "react-icons/lu";

export function ToggleGroupMultipleExample() {
  return (
    <ToggleGroupRoot multiple>
      <ToggleGroupItem value="bold">
        <LuBold size={16} />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic">
        <LuItalic size={16} />
      </ToggleGroupItem>
      <ToggleGroupItem value="underline">
        <LuUnderline size={16} />
      </ToggleGroupItem>
    </ToggleGroupRoot>
  );
}
