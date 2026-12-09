import { RadioGroup, RadioGroupItem } from "hygge-ui/radio";

export function RadioBasicExample() {
  return (
    <RadioGroup label="Select an option">
      <div className="flex items-center gap-4">
        <RadioGroupItem value="1">Option 1</RadioGroupItem>
        <RadioGroupItem value="2">Option 2</RadioGroupItem>
        <RadioGroupItem value="3">Option 3</RadioGroupItem>
      </div>
    </RadioGroup>
  );
}
