import { Separator } from "hygge-ui/separator";

export function SeparatorLabelExample() {
  return (
    <div className="flex flex-col gap-2">
      <Separator label="Label (start)" labelPlacement="start" />
      <Separator label="Label (end)" labelPlacement="end" />
      <Separator label="Label (center)" labelPlacement="center" />
    </div>
  );
}
