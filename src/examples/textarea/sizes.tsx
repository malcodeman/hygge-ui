import { Textarea } from "hygge-ui/textarea";

export function TextareaSizesExample() {
  return (
    <div className="flex flex-col gap-2">
      <Textarea placeholder="size - xs" size="xs" />
      <Textarea placeholder="size - sm" size="sm" />
      <Textarea placeholder="size - md" size="md" />
      <Textarea placeholder="size - lg" size="lg" />
      <Textarea placeholder="size - xl" size="xl" />
    </div>
  );
}
