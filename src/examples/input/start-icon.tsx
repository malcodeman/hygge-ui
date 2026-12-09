import { Input, InputGroup } from "hygge-ui/input";
import { LuUser } from "react-icons/lu";

export function InputStartIconExample() {
  return (
    <InputGroup startElement={<LuUser size={16} />}>
      <Input placeholder="Username" />
    </InputGroup>
  );
}
