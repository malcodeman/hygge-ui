import { Button } from "hygge-ui/button";
import { Checkbox } from "hygge-ui/checkbox";
import { Field } from "hygge-ui/field";
import { Input } from "hygge-ui/input";

export function CheckboxCompositionExample() {
  return (
    <div className="flex max-w-xs flex-col items-start gap-2">
      <Field label="Username">
        <Input placeholder="username" />
      </Field>
      <Field label="Password">
        <Input placeholder="password" />
      </Field>
      <Checkbox label="Remember me" />
      <Button>Submit</Button>
    </div>
  );
}
