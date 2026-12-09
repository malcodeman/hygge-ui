import { Separator } from "hygge-ui/separator";
import { Text } from "hygge-ui/text";

export function SeparatorVerticalExample() {
  return (
    <div className="flex items-center gap-2">
      <Text>First</Text>
      <Separator orientation="vertical" className="h-4" />
      <Text>Second</Text>
    </div>
  );
}
