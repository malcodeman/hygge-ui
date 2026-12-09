import { Input } from "hygge-ui/input";

export function InputVariantsExample() {
  return (
    <div className="flex flex-col gap-2">
      <Input variant="subtle" placeholder="Subtle" />
      <Input variant="outline" placeholder="Outline" />
    </div>
  );
}
