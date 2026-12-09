import { Progress } from "hygge-ui/progress";

export function ProgressSizesExample() {
  return (
    <div className="flex max-w-xs flex-col gap-2">
      <Progress size="xs" value={50} />
      <Progress size="sm" value={50} />
      <Progress size="md" value={50} />
      <Progress size="lg" value={50} />
      <Progress size="xl" value={50} />
    </div>
  );
}
