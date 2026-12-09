import { Button } from "hygge-ui/button";
import { Field } from "hygge-ui/field";
import { Input } from "hygge-ui/input";
import { PopoverContent, PopoverRoot, PopoverTrigger } from "hygge-ui/popover";
import { Textarea } from "hygge-ui/textarea";

export function PopoverFormExample() {
  return (
    <PopoverRoot>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm">
          Click me
        </Button>
      </PopoverTrigger>
      <PopoverContent>
        <div className="flex flex-col gap-4">
          <Field label="Width">
            <Input placeholder="40px" />
          </Field>
          <Field label="Height">
            <Input placeholder="32px" />
          </Field>
          <Field label="Comments">
            <Textarea placeholder="Start typing..." />
          </Field>
        </div>
      </PopoverContent>
    </PopoverRoot>
  );
}
