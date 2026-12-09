import { Field } from "hygge-ui/field";
import { Textarea } from "hygge-ui/textarea";

export function TextareaErrorTextExample() {
  return (
    <div className="flex gap-10">
      <Field invalid label="Comment" helperText="Field is required.">
        <Textarea placeholder="Start typing..." />
      </Field>
      <Field invalid label="Comment" helperText="Field is required.">
        <Textarea placeholder="Start typing..." variant="outline" />
      </Field>
    </div>
  );
}
