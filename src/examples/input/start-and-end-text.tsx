import { Input, InputGroup } from "hygge-ui/input";

export function InputStartAndEndTextExample() {
  return (
    <InputGroup startElement="$" endElement="USD">
      <Input placeholder="0.00" />
    </InputGroup>
  );
}
