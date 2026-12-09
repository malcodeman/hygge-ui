import { Field } from "hygge-ui/field";
import { Input } from "hygge-ui/input";

export function FieldErrorTextExample() {
  return (
    <Field errorText="This is an error text" label="Email" invalid>
      <Input placeholder="me@example.com" />
    </Field>
  );
}
