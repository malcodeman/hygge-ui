import { Switch } from "hygge-ui/switch";
import { Text } from "hygge-ui/text";

export function SwitchColorExample() {
  return (
    <div className="grid grid-cols-[8ch_1fr] items-center gap-y-2">
      <Text>gray</Text>
      <Switch colorPalette="gray" defaultChecked />
      <Text>orange</Text>
      <Switch colorPalette="orange" defaultChecked />
      <Text>teal</Text>
      <Switch colorPalette="teal" defaultChecked />
      <Text>green</Text>
      <Switch colorPalette="green" defaultChecked />
      <Text>red</Text>
      <Switch colorPalette="red" defaultChecked />
    </div>
  );
}
