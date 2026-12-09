import { Skeleton, SkeletonCircle } from "hygge-ui/skeleton";

export function SkeletonBasicExample() {
  return (
    <div className="flex items-center gap-2">
      <SkeletonCircle className="size-12" />
      <div className="flex flex-1 flex-col gap-1">
        <Skeleton className="h-5" />
        <Skeleton className="h-5 w-[80%]" />
      </div>
    </div>
  );
}
