import { Field } from "hygge-ui/field";
import { Input } from "hygge-ui/input";

export function FieldBasicExample() {
  return (
    <Field label="Email">
      <Input placeholder="me@example.com" />
    </Field>
  );
}
