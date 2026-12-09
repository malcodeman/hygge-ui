import { cn } from "./cn";

type SkeletonProps = React.HTMLAttributes<HTMLDivElement>;

export function Skeleton(props: SkeletonProps) {
  const { className, ...rest } = props;

  return (
    <div
      {...rest}
      className={cn("bg-fg-default/8 animate-pulse rounded-sm", className)}
    />
  );
}

type SkeletonCircleProps = React.HTMLAttributes<HTMLDivElement>;

export function SkeletonCircle(props: SkeletonCircleProps) {
  const { className, ...rest } = props;

  return (
    <div
      {...rest}
      className={cn(
        "bg-fg-default/8 shrink-0 animate-pulse rounded-full",
        className,
      )}
    />
  );
}

type SkeletonTextProps = React.HTMLAttributes<HTMLDivElement> & {
  noOfLines?: number;
};

export function SkeletonText(props: SkeletonTextProps) {
  const { className, noOfLines = 3, ...rest } = props;

  return (
    <div {...rest} className={cn("flex w-full flex-col gap-1", className)}>
      {[...Array(noOfLines)].map((_, index) => {
        const isLastLine = index === noOfLines - 1;
        const applyMaxWidth = isLastLine && noOfLines > 1;

        return (
          <div
            key={index}
            className={cn(
              "bg-fg-default/8 h-4 w-full animate-pulse rounded-sm",
              {
                "max-w-[80%]": applyMaxWidth,
              },
            )}
          />
        );
      })}
    </div>
  );
}
