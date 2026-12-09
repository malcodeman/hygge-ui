import { RadioGroup, RadioGroupItem } from "hygge-ui/radio";
import { Text } from "hygge-ui/text";

export function RadioColorExample() {
  return (
    <div className="grid grid-cols-[8ch_1fr] items-center gap-y-2">
      <Text>gray</Text>
      <RadioGroup colorPalette="gray" value="gray">
        <RadioGroupItem value="gray" />
      </RadioGroup>
      <Text>orange</Text>
      <RadioGroup colorPalette="orange" value="orange">
        <RadioGroupItem value="orange" />
      </RadioGroup>
      <Text>teal</Text>
      <RadioGroup colorPalette="teal" value="teal">
        <RadioGroupItem value="teal" />
      </RadioGroup>
      <Text>green</Text>
      <RadioGroup colorPalette="green" value="green">
        <RadioGroupItem value="green" />
      </RadioGroup>
      <Text>red</Text>
      <RadioGroup colorPalette="red" value="red">
        <RadioGroupItem value="red" />
      </RadioGroup>
    </div>
  );
}
