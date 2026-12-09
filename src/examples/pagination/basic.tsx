import {
  PaginationItems,
  PaginationNextTrigger,
  PaginationPrevTrigger,
  PaginationRoot,
} from "hygge-ui/pagination";

export function PaginationBasicExample() {
  return (
    <PaginationRoot count={20} pageSize={2} defaultPage={1}>
      <PaginationPrevTrigger />
      <PaginationItems />
      <PaginationNextTrigger />
    </PaginationRoot>
  );
}
