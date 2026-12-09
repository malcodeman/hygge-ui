import { Rating } from "hygge-ui/rating";
import { Text } from "hygge-ui/text";

export function RatingColorExample() {
  return (
    <div className="grid grid-cols-[8ch_1fr] items-center gap-y-2">
      <Text>gray</Text>
      <Rating colorPalette="gray" count={5} defaultValue={3} />
      <Text>orange</Text>
      <Rating colorPalette="orange" count={5} defaultValue={3} />
      <Text>teal</Text>
      <Rating colorPalette="teal" count={5} defaultValue={3} />
      <Text>green</Text>
      <Rating colorPalette="green" count={5} defaultValue={3} />
      <Text>red</Text>
      <Rating colorPalette="red" count={5} defaultValue={3} />
    </div>
  );
}
