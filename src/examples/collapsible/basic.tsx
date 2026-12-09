import {
  CollapsibleContent,
  CollapsibleRoot,
  CollapsibleTrigger,
} from "hygge-ui/collapsible";

export function CollapsibleBasicExample() {
  return (
    <CollapsibleRoot>
      <CollapsibleTrigger>Toggle</CollapsibleTrigger>
      <CollapsibleContent>Content</CollapsibleContent>
    </CollapsibleRoot>
  );
}
