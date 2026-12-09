import { RadioGroup, RadioGroupItem } from "hygge-ui/radio";

export function RadioSizesExample() {
  return (
    <div className="flex flex-col gap-4">
      <RadioGroup size="xs">
        <RadioGroupItem value="xs">Radio xs</RadioGroupItem>
      </RadioGroup>
      <RadioGroup size="sm">
        <RadioGroupItem value="sm">Radio sm</RadioGroupItem>
      </RadioGroup>
      <RadioGroup>
        <RadioGroupItem value="md">Radio md</RadioGroupItem>
      </RadioGroup>
      <RadioGroup size="lg">
        <RadioGroupItem value="lg">Radio lg</RadioGroupItem>
      </RadioGroup>
      <RadioGroup size="xl">
        <RadioGroupItem value="xl">Radio xl</RadioGroupItem>
      </RadioGroup>
    </div>
  );
}
