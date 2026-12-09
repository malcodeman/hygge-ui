import { Input } from "hygge-ui/input";

export function InputSizesExample() {
  return (
    <div className="flex flex-col gap-2">
      <Input placeholder="size - xs" size="xs" />
      <Input placeholder="size - sm" size="sm" />
      <Input placeholder="size - md" size="md" />
      <Input placeholder="size - lg" size="lg" />
      <Input placeholder="size - xl" size="xl" />
    </div>
  );
}
