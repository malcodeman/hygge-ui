import {
  CollapsibleContent,
  CollapsibleRoot,
  CollapsibleTrigger,
} from "hygge-ui/collapsible";

export function CollapsibleDisabledExample() {
  return (
    <CollapsibleRoot disabled>
      <CollapsibleTrigger>Toggle (Disabled)</CollapsibleTrigger>
      <CollapsibleContent>
        This content cannot be toggled because the collapsible is disabled using
        the <code>disabled</code> prop.
      </CollapsibleContent>
    </CollapsibleRoot>
  );
}
