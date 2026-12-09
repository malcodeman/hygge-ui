import { Separator } from "hygge-ui/separator";
import { Text } from "hygge-ui/text";

export function SeparatorColorExample() {
  return (
    <div className="grid grid-cols-[8ch_1fr] items-center gap-y-2">
      <Text>gray</Text>
      <Separator colorPalette="gray" size="lg" />
      <Text>orange</Text>
      <Separator colorPalette="orange" size="lg" />
      <Text>teal</Text>
      <Separator colorPalette="teal" size="lg" />
      <Text>green</Text>
      <Separator colorPalette="green" size="lg" />
      <Text>red</Text>
      <Separator colorPalette="red" size="lg" />
    </div>
  );
}
