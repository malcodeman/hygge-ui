import { Checkbox } from "hygge-ui/checkbox";

export function CheckboxSizesExample() {
  return (
    <div className="flex flex-col gap-2">
      <Checkbox size="sm" label="Checkbox sm" />
      <Checkbox size="md" label="Checkbox md" />
      <Checkbox size="lg" label="Checkbox lg" />
    </div>
  );
}
