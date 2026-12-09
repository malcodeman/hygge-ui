import { ProgressCircle } from "hygge-ui/progress-circle";

export function ProgressCircleSizesExample() {
  return (
    <div className="flex items-center gap-10">
      <ProgressCircle size="xs" value={30} />
      <ProgressCircle size="sm" value={30} />
      <ProgressCircle size="md" value={30} />
      <ProgressCircle size="lg" value={30} />
      <ProgressCircle size="xl" value={30} />
    </div>
  );
}
