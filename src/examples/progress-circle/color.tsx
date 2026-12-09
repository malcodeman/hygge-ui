import { ProgressCircle } from "hygge-ui/progress-circle";
import { Text } from "hygge-ui/text";

export function ProgressCircleColorExample() {
  return (
    <div className="grid grid-cols-[8ch_1fr] items-center gap-y-2">
      <Text>gray</Text>
      <ProgressCircle colorPalette="gray" value={30} />
      <Text>orange</Text>
      <ProgressCircle colorPalette="orange" value={30} />
      <Text>teal</Text>
      <ProgressCircle colorPalette="teal" value={30} />
      <Text>green</Text>
      <ProgressCircle colorPalette="green" value={30} />
      <Text>red</Text>
      <ProgressCircle colorPalette="red" value={30} />
    </div>
  );
}
