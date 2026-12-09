import { Field } from "hygge-ui/field";
import { Input } from "hygge-ui/input";

export function FieldDisabledExample() {
  return (
    <Field label="Email" disabled>
      <Input placeholder="me@example.com" />
    </Field>
  );
}
