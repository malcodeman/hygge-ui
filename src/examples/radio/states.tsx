import { RadioGroup, RadioGroupItem } from "hygge-ui/radio";

export function RadioStatesExample() {
  return (
    <div className="flex flex-col gap-4">
      <RadioGroup disabled>
        <RadioGroupItem value="1">Disabled</RadioGroupItem>
      </RadioGroup>
      <RadioGroup value="2" disabled>
        <RadioGroupItem value="2">Disabled</RadioGroupItem>
      </RadioGroup>
      <RadioGroup readOnly>
        <RadioGroupItem value="3">Readonly</RadioGroupItem>
      </RadioGroup>
      <RadioGroup invalid>
        <RadioGroupItem value="4">Invalid</RadioGroupItem>
      </RadioGroup>
    </div>
  );
}
