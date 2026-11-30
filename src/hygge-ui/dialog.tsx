import { createContext, useContext } from "react";
import { Dialog as ArkDialog } from "@ark-ui/react/dialog";
import { Portal } from "@ark-ui/react/portal";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "./cn";

const dialogContentVariants = cva(
  [
    "bg-bg-default relative z-[calc(50+var(--layer-index,0))] flex max-h-[calc(100vh-2rem)] w-full flex-col rounded-lg shadow-[0_0_0_1px_#E9E8E6] outline-none dark:shadow-[0_0_0_1px_#2a2a28]",
    "data-[state=closed]:animate-scale-fade-out data-[state=open]:animate-scale-fade-in",
    "translate-x-[calc(-1*var(--scrollbar-width,0)/2)]",
    "transition-[transform,scale] duration-100 ease-in-out data-has-nested:scale-[calc(1-var(--nested-layer-count)*0.05)]",
  ],
  {
    variants: {
      size: {
        xs: "max-w-sm",
        sm: "max-w-md",
        md: "max-w-lg",
        lg: "max-w-2xl",
        xl: "max-w-4xl",
        cover: "h-[calc(100dvh-2rem)] max-w-[calc(100vw-2rem)]",
        full: "h-dvh max-h-dvh rounded-none",
      },
      placement: {
        top: "my-16",
        center: "",
        bottom: "my-16",
      },
    },
    defaultVariants: {
      size: "md",
      placement: "center",
    },
  },
);

const dialogPositionerVariants = cva(
  "fixed inset-0 z-[calc(50+var(--layer-index,0))] flex scrollbar-gutter-both justify-center overscroll-y-none",
  {
    variants: {
      placement: {
        top: "items-start",
        center: "items-center",
        bottom: "items-end",
      },
    },
    defaultVariants: {
      placement: "center",
    },
  },
);

type DialogSize = VariantProps<typeof dialogContentVariants>["size"];
type DialogPlacement = VariantProps<typeof dialogContentVariants>["placement"];

const DialogStyleContext = createContext<{
  size?: DialogSize;
  placement?: DialogPlacement;
}>({});

type DialogRootProps = {
  size?: DialogSize;
  placement?: DialogPlacement;
} & ArkDialog.RootProps;

export function DialogRoot(props: DialogRootProps) {
  const { size, placement, ...rest } = props;

  return (
    <DialogStyleContext.Provider value={{ size, placement }}>
      <ArkDialog.Root {...rest} />
    </DialogStyleContext.Provider>
  );
}

export function DialogTrigger(props: ArkDialog.TriggerProps) {
  return <ArkDialog.Trigger {...props} />;
}

export function DialogContent(props: ArkDialog.ContentProps) {
  const { className, ...rest } = props;
  const { size, placement } = useContext(DialogStyleContext);

  function getPlacement() {
    if (size === "cover" || size === "full") {
      return "center";
    }

    return placement;
  }

  return (
    <Portal>
      <ArkDialog.Backdrop
        className={cn(
          "data-[state=closed]:animate-fade-out data-[state=open]:animate-fade-in fixed inset-0 z-[calc(50+var(--layer-index,0))] bg-white/80 blur-xs dark:bg-black/80",
        )}
      />
      <ArkDialog.Positioner
        className={dialogPositionerVariants({ placement: getPlacement() })}
      >
        <ArkDialog.Content
          {...rest}
          className={cn(
            dialogContentVariants({ size, placement: getPlacement() }),
            className,
          )}
        />
      </ArkDialog.Positioner>
    </Portal>
  );
}

export function DialogTitle(props: ArkDialog.TitleProps) {
  const { className, ...rest } = props;

  return (
    <ArkDialog.Title
      {...rest}
      className={cn("text-fg-default text-lg font-semibold", className)}
    />
  );
}

export function DialogDescription(props: ArkDialog.DescriptionProps) {
  const { className, ...rest } = props;

  return (
    <ArkDialog.Description
      {...rest}
      className={cn("text-fg-muted text-sm/6", className)}
    />
  );
}

export function DialogHeader(props: React.ComponentPropsWithoutRef<"header">) {
  const { className, ...rest } = props;

  return <header {...rest} className={cn("p-4 pb-2", className)} />;
}

export function DialogBody(props: React.ComponentPropsWithoutRef<"div">) {
  const { className, ...rest } = props;

  return <div {...rest} className={cn("flex-1 px-4 py-2", className)} />;
}

export function DialogFooter(props: React.ComponentPropsWithoutRef<"footer">) {
  const { className, ...rest } = props;

  return (
    <footer
      {...rest}
      className={cn("flex justify-end gap-2 p-4 pt-2", className)}
    />
  );
}

export function DialogCloseTrigger(props: ArkDialog.CloseTriggerProps) {
  const { className, ...rest } = props;

  return (
    <ArkDialog.CloseTrigger
      {...rest}
      className={cn("absolute inset-e-1 top-1", className)}
    />
  );
}

export function DialogActionTrigger(props: ArkDialog.CloseTriggerProps) {
  return <ArkDialog.CloseTrigger {...props} />;
}

export function DialogContext(props: ArkDialog.ContextProps) {
  return <ArkDialog.Context {...props} />;
}
