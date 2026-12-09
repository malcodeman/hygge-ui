import { ToggleGroupItem, ToggleGroupRoot } from "hygge-ui/toggle-group";
import { LuAlignCenter, LuAlignLeft, LuAlignRight } from "react-icons/lu";

export function ToggleGroupSizesExample() {
  return (
    <div className="flex flex-col items-start gap-2">
      <ToggleGroupRoot size="xs">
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
      <ToggleGroupRoot size="sm">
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
      <ToggleGroupRoot size="md">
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
      <ToggleGroupRoot size="lg">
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
      <ToggleGroupRoot size="xl">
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
    </div>
  );
}
