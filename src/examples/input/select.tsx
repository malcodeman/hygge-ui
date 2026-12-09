import { Input, InputGroup } from "hygge-ui/input";

export function InputSelectExample() {
  return (
    <InputGroup
      startElement="https://"
      endElement={
        <select defaultValue=".com">
          <option value=".com">.com</option>
          <option value=".org">.org</option>
          <option value=".net">.net</option>
        </select>
      }
    >
      <Input placeholder="yoursite.com" className="ps-[7ch] pe-20" />
    </InputGroup>
  );
}
