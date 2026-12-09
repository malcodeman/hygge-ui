import { Button } from "hygge-ui/button";

export function ButtonVariantsExample() {
  return (
    <div className="flex gap-2">
      <Button variant="solid">Solid</Button>
      <Button variant="subtle">Subtle</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Destructive</Button>
    </div>
  );
}
