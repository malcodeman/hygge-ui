import { Rating } from "hygge-ui/rating";

export function RatingSizesExample() {
  return (
    <div className="flex flex-col gap-2">
      <Rating size="xs" />
      <Rating size="sm" />
      <Rating size="md" />
      <Rating size="lg" />
      <Rating size="xl" />
    </div>
  );
}
