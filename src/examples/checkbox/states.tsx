import { Checkbox } from "hygge-ui/checkbox";

export function CheckboxStatesExample() {
  return (
    <div className="flex flex-col gap-2">
      <Checkbox label="Disabled" disabled />
      <Checkbox label="Disabled" defaultChecked disabled />
      <Checkbox label="Readonly" readOnly />
      <Checkbox label="Invalid" invalid />
    </div>
  );
}
