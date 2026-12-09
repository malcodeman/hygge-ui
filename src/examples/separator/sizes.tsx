import { Separator } from "hygge-ui/separator";

export function SeparatorSizesExample() {
  return (
    <div className="flex flex-col gap-2">
      <Separator size="xs" />
      <Separator size="sm" />
      <Separator size="md" />
      <Separator size="lg" />
    </div>
  );
}
