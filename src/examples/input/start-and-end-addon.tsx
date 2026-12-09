import { Input, InputGroup } from "hygge-ui/input";

export function InputStartAndEndAddonExample() {
  return (
    <InputGroup startAddon="$" endAddon="USD">
      <Input placeholder="0.00" variant="outline" />
    </InputGroup>
  );
}
