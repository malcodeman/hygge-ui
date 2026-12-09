import { CheckboxCard } from "hygge-ui/checkbox-card";

export function CheckboxCardStatesExample() {
  return (
    <div className="flex max-w-sm flex-col gap-2">
      <CheckboxCard label="Disabled" disabled />
      <CheckboxCard label="Disabled" defaultChecked disabled />
      <CheckboxCard label="Readonly" readOnly />
      <CheckboxCard label="Invalid" invalid />
    </div>
  );
}
