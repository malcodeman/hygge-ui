import { Input, InputGroup } from "hygge-ui/input";

export function InputStartTextExample() {
  return (
    <InputGroup startElement="https://">
      <Input placeholder="yoursite.com" className="ps-[7ch]" />
    </InputGroup>
  );
}
