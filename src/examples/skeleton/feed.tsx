import { Skeleton, SkeletonCircle, SkeletonText } from "hygge-ui/skeleton";

export function SkeletonFeedExample() {
  return (
    <div className="max-w-xs">
      <div className="mb-4 flex w-full items-center gap-2">
        <SkeletonCircle className="size-10" />
        <SkeletonText noOfLines={2} />
      </div>
      <Skeleton className="h-48" />
    </div>
  );
}
