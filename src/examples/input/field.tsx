import { Field } from "hygge-ui/field";
import { Input } from "hygge-ui/input";

export function InputFieldExample() {
  return (
    <div className="flex gap-10">
      <Field required label="Email">
        <Input placeholder="me@example.com" />
      </Field>
      <Field required label="Email">
        <Input placeholder="me@example.com" variant="outline" />
      </Field>
    </div>
  );
}
