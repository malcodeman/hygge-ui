import { Toggle } from "hygge-ui/toggle";
import { LuBold } from "react-icons/lu";

export function ToggleDisabledExample() {
  return (
    <div className="flex gap-2">
      <Toggle disabled>
        <LuBold size={16} />
      </Toggle>
      <Toggle disabled pressed>
        <LuBold size={16} />
      </Toggle>
    </div>
  );
}
