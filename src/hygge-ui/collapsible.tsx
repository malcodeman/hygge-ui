import { Collapsible as ArkCollapsible } from "@ark-ui/react/collapsible";
import { cn } from "./cn";

export function CollapsibleRoot(props: ArkCollapsible.RootProps) {
  return <ArkCollapsible.Root {...props} />;
}

export function CollapsibleTrigger(props: ArkCollapsible.TriggerProps) {
  const { className, ...rest } = props;

  return (
    <ArkCollapsible.Trigger
      {...rest}
      className={cn(
        "data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className,
      )}
    />
  );
}

export function CollapsibleContent(props: ArkCollapsible.ContentProps) {
  const { className, ...rest } = props;

  return (
    <ArkCollapsible.Content
      {...rest}
      className={cn(
        "data-[state=closed]:animate-collapsible-collapse data-[state=open]:animate-collapsible-expand data-has-collapsed-size:data-[state=closed]:animate-collapsible-collapse-height data-has-collapsed-size:data-[state=open]:animate-collapsible-expand-height overflow-hidden",
        className,
      )}
    />
  );
}

export function CollapsibleContext(props: ArkCollapsible.ContextProps) {
  return <ArkCollapsible.Context {...props} />;
}
