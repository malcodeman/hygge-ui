import { Field } from "hygge-ui/field";
import { Input } from "hygge-ui/input";

export function InputHelperTextExample() {
  return (
    <div className="flex gap-10">
      <Field required label="Email" helperText="We'll never share your email.">
        <Input placeholder="Enter your email" />
      </Field>
      <Field required label="Email" helperText="We'll never share your email.">
        <Input placeholder="Enter your email" variant="outline" />
      </Field>
    </div>
  );
}
