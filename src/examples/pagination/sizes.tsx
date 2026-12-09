import {
  PaginationItems,
  PaginationNextTrigger,
  PaginationPrevTrigger,
  PaginationRoot,
} from "hygge-ui/pagination";

export function PaginationSizesExample() {
  return (
    <div className="flex flex-col gap-2">
      <PaginationRoot size="xs" count={20} pageSize={2} defaultPage={1}>
        <PaginationPrevTrigger />
        <PaginationItems />
        <PaginationNextTrigger />
      </PaginationRoot>
      <PaginationRoot size="sm" count={20} pageSize={2} defaultPage={1}>
        <PaginationPrevTrigger />
        <PaginationItems />
        <PaginationNextTrigger />
      </PaginationRoot>
      <PaginationRoot size="md" count={20} pageSize={2} defaultPage={1}>
        <PaginationPrevTrigger />
        <PaginationItems />
        <PaginationNextTrigger />
      </PaginationRoot>
      <PaginationRoot size="lg" count={20} pageSize={2} defaultPage={1}>
        <PaginationPrevTrigger />
        <PaginationItems />
        <PaginationNextTrigger />
      </PaginationRoot>
      <PaginationRoot size="xl" count={20} pageSize={2} defaultPage={1}>
        <PaginationPrevTrigger />
        <PaginationItems />
        <PaginationNextTrigger />
      </PaginationRoot>
    </div>
  );
}
