import { Field } from "hygge-ui/field";
import { Input } from "hygge-ui/input";

export function InputErrorTextExample() {
  return (
    <div className="flex gap-10">
      <Field invalid label="Email" helperText="This field is required.">
        <Input placeholder="Enter your email" />
      </Field>
      <Field invalid label="Email" helperText="This field is required.">
        <Input placeholder="Enter your email" variant="outline" />
      </Field>
    </div>
  );
}
