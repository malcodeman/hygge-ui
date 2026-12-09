import { Separator } from "hygge-ui/separator";

export function SeparatorVariantsExample() {
  return (
    <div className="flex flex-col gap-2">
      <Separator variant="solid" />
      <Separator variant="dashed" />
      <Separator variant="dotted" />
    </div>
  );
}
