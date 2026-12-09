import {
  CollapsibleContent,
  CollapsibleRoot,
  CollapsibleTrigger,
} from "hygge-ui/collapsible";

export function CollapsibleInitialOpenExample() {
  return (
    <CollapsibleRoot defaultOpen>
      <CollapsibleTrigger>Toggle</CollapsibleTrigger>
      <CollapsibleContent>Lorem ipsum</CollapsibleContent>
    </CollapsibleRoot>
  );
}
