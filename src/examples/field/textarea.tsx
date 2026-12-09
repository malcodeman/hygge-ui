import { Field } from "hygge-ui/field";
import { Textarea } from "hygge-ui/textarea";

export function FieldTextareaExample() {
  return (
    <Field label="Email">
      <Textarea placeholder="me@example.com" />
    </Field>
  );
}
