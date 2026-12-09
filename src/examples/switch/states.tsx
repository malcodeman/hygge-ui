import { Switch } from "hygge-ui/switch";

export function SwitchStatesExample() {
  return (
    <div className="flex flex-col gap-2">
      <Switch label="Disabled" disabled />
      <Switch label="Disabled" defaultChecked disabled />
      <Switch label="Readonly" readOnly />
      <Switch label="Invalid" invalid />
    </div>
  );
}
