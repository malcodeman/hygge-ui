import { Field } from "hygge-ui/field";
import { Input } from "hygge-ui/input";

export function FieldHelperTextExample() {
  return (
    <Field helperText="This is a helper text" label="Email">
      <Input placeholder="me@example.com" />
    </Field>
  );
}
