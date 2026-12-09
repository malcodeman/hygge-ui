import { Progress } from "hygge-ui/progress";
import { Text } from "hygge-ui/text";

export function ProgressColorExample() {
  return (
    <div className="grid grid-cols-[8ch_1fr] items-center gap-y-2">
      <Text>gray</Text>
      <Progress colorPalette="gray" value={50} className="w-32" />
      <Text>orange</Text>
      <Progress colorPalette="orange" value={50} className="w-32" />
      <Text>teal</Text>
      <Progress colorPalette="teal" value={50} className="w-32" />
      <Text>green</Text>
      <Progress colorPalette="green" value={50} className="w-32" />
      <Text>red</Text>
      <Progress colorPalette="red" value={50} className="w-32" />
    </div>
  );
}
