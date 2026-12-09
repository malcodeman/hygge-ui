import { Field } from "hygge-ui/field";
import { Textarea } from "hygge-ui/textarea";

export function TextareaHelperTextExample() {
  return (
    <div className="flex gap-10">
      <Field required label="Comment" helperText="Max 500 characters.">
        <Textarea placeholder="Start typing..." />
      </Field>
      <Field required label="Comment" helperText="Max 500 characters.">
        <Textarea placeholder="Start typing..." variant="outline" />
      </Field>
    </div>
  );
}
