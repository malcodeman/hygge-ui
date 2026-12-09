import {
  CollapsibleContent,
  CollapsibleRoot,
  CollapsibleTrigger,
} from "hygge-ui/collapsible";

export function CollapsibleLazyMountedExample() {
  return (
    <CollapsibleRoot unmountOnExit>
      <CollapsibleTrigger className="py-3">
        Toggle Collapse (Unmount on exit)
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div className="border-border-default rounded-md border p-4 text-sm/6">
          If you inspect the DOM, you'll notice that the content is unmounted
          when collapsed. This is useful for performance reasons when you have a
          lot of collapsible content.
        </div>
      </CollapsibleContent>
    </CollapsibleRoot>
  );
}
