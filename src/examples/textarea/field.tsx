import { Field } from "hygge-ui/field";
import { Textarea } from "hygge-ui/textarea";

export function TextareaFieldExample() {
  return (
    <div className="flex gap-10">
      <Field required label="Email">
        <Textarea placeholder="me@example.com" />
      </Field>
      <Field required label="Email">
        <Textarea placeholder="me@example.com" variant="outline" />
      </Field>
    </div>
  );
}
