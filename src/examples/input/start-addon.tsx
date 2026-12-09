import { Input, InputGroup } from "hygge-ui/input";

export function InputStartAddonExample() {
  return (
    <InputGroup startAddon="https://">
      <Input placeholder="yoursite.com" />
    </InputGroup>
  );
}
