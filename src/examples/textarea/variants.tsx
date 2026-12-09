import { Textarea } from "hygge-ui/textarea";

export function TextareaVariantsExample() {
  return (
    <div className="flex flex-col gap-2">
      <Textarea variant="subtle" placeholder="Subtle" />
      <Textarea variant="outline" placeholder="Outline" />
    </div>
  );
}
