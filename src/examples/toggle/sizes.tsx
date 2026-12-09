import { Toggle } from "hygge-ui/toggle";
import { LuBold } from "react-icons/lu";

export function ToggleSizesExample() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Toggle size="xs">
        <LuBold size={16} />
      </Toggle>
      <Toggle size="sm">
        <LuBold size={16} />
      </Toggle>
      <Toggle size="md">
        <LuBold size={16} />
      </Toggle>
      <Toggle size="lg">
        <LuBold size={16} />
      </Toggle>
      <Toggle size="xl">
        <LuBold size={16} />
      </Toggle>
    </div>
  );
}
