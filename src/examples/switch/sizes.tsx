import { Switch } from "hygge-ui/switch";

export function SwitchSizesExample() {
  return (
    <div className="flex flex-col gap-2">
      <Switch size="xs" label="Switch xs" />
      <Switch size="sm" label="Switch sm" />
      <Switch size="md" label="Switch md" />
      <Switch size="lg" label="Switch lg" />
      <Switch size="xl" label="Switch xl" />
    </div>
  );
}
