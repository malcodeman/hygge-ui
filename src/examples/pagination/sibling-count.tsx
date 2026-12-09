import {
  PaginationItems,
  PaginationNextTrigger,
  PaginationPrevTrigger,
  PaginationRoot,
} from "hygge-ui/pagination";

export function PaginationSiblingCountExample() {
  return (
    <PaginationRoot siblingCount={2} count={200} pageSize={10} defaultPage={10}>
      <PaginationPrevTrigger />
      <PaginationItems />
      <PaginationNextTrigger />
    </PaginationRoot>
  );
}
