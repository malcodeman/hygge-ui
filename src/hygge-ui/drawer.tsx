import { createContext, useContext } from "react";
import { Drawer as ArkDrawer } from "@ark-ui/react/drawer";
import { Portal } from "@ark-ui/react/portal";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "./cn";

const drawerContentVariants = cva(
  [
    "bg-bg-default relative z-[calc(50+var(--layer-index,0))] flex max-h-[96svh] w-full flex-col rounded-t-lg shadow-[0_0_0_1px_#E9E8E6] outline-none dark:shadow-[0_0_0_1px_#2a2a28]",
    "transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]",
    // Bleed: fills the gap revealed when the drawer is dragged past its resting position
    "after:pointer-events-none after:absolute after:inset-x-0 after:top-full after:h-12 after:bg-inherit after:content-['']",
    "data-[state=closed]:animate-drawer-slide-out-bottom data-[state=open]:animate-drawer-slide-in-bottom",
    // Top
    "data-[swipe-direction=up]:rounded-t-none data-[swipe-direction=up]:rounded-b-lg",
    "data-[swipe-direction=up]:after:top-auto data-[swipe-direction=up]:after:bottom-full",
    "data-[swipe-direction=up]:data-[state=closed]:animate-drawer-slide-out-top data-[swipe-direction=up]:data-[state=open]:animate-drawer-slide-in-top",
    // Left
    "data-[swipe-direction=left]:max-h-none data-[swipe-direction=left]:max-w-(--drawer-size) data-[swipe-direction=left]:rounded-none data-[swipe-direction=left]:rounded-r-lg",
    "data-[swipe-direction=left]:after:inset-x-auto data-[swipe-direction=left]:after:inset-y-0 data-[swipe-direction=left]:after:right-full data-[swipe-direction=left]:after:h-auto data-[swipe-direction=left]:after:w-12",
    "data-[swipe-direction=left]:data-[state=closed]:animate-drawer-slide-out-left data-[swipe-direction=left]:data-[state=open]:animate-drawer-slide-in-left",
    // Right
    "data-[swipe-direction=right]:max-h-none data-[swipe-direction=right]:max-w-(--drawer-size) data-[swipe-direction=right]:rounded-none data-[swipe-direction=right]:rounded-l-lg",
    "data-[swipe-direction=right]:after:inset-x-auto data-[swipe-direction=right]:after:inset-y-0 data-[swipe-direction=right]:after:left-full data-[swipe-direction=right]:after:h-auto data-[swipe-direction=right]:after:w-12",
    "data-[swipe-direction=right]:data-[state=closed]:animate-drawer-slide-out-right data-[swipe-direction=right]:data-[state=open]:animate-drawer-slide-in-right",
  ],
  {
    variants: {
      size: {
        xs: "[--drawer-size:20rem]",
        sm: "[--drawer-size:28rem]",
        md: "[--drawer-size:32rem]",
        lg: "[--drawer-size:42rem]",
        xl: "[--drawer-size:56rem]",
        full: "max-h-none rounded-none! [--drawer-size:100%] data-[swipe-direction=down]:h-dvh data-[swipe-direction=up]:h-dvh",
      },
    },
    defaultVariants: {
      size: "xs",
    },
  },
);

type DrawerSize = VariantProps<typeof drawerContentVariants>["size"];

const DrawerSizeContext = createContext<DrawerSize>(undefined);

type DrawerPlacement = "bottom" | "top" | "start" | "end";

type DrawerRootProps = {
  size?: DrawerSize;
  placement?: DrawerPlacement;
} & Omit<ArkDrawer.RootProps, "swipeDirection">;

export function DrawerRoot(props: DrawerRootProps) {
  const { size, placement = "end", ...rest } = props;

  function getSwipeDirection() {
    switch (placement) {
      case "bottom":
        return "down";
      case "top":
        return "up";
      default:
        return placement;
    }
  }

  return (
    <DrawerSizeContext.Provider value={size}>
      <ArkDrawer.Root swipeDirection={getSwipeDirection()} {...rest} />
    </DrawerSizeContext.Provider>
  );
}

export function DrawerTrigger(props: ArkDrawer.TriggerProps) {
  return <ArkDrawer.Trigger {...props} />;
}

type DrawerContentProps = {
  showGrabber?: boolean;
} & ArkDrawer.ContentProps;

export function DrawerContent(props: DrawerContentProps) {
  const { showGrabber = true, className, children, ...rest } = props;
  const size = useContext(DrawerSizeContext);

  return (
    <Portal>
      <ArkDrawer.Backdrop
        className={cn(
          "data-[state=closed]:animate-fade-out data-[state=open]:animate-fade-in fixed inset-s-0 top-0 z-[calc(50+var(--layer-index,0))] h-dvh w-screen bg-white/80 blur-xs dark:bg-black/80",
        )}
      />
      <ArkDrawer.Positioner
        className={cn(
          "fixed inset-s-0 top-0 z-[calc(50+var(--layer-index,0))] flex h-dvh w-screen items-end justify-center",
          "data-[swipe-direction=up]:items-start",
          "data-[swipe-direction=left]:items-stretch data-[swipe-direction=left]:justify-start",
          "data-[swipe-direction=right]:items-stretch data-[swipe-direction=right]:justify-end",
        )}
      >
        <ArkDrawer.Content
          {...rest}
          className={cn(drawerContentVariants({ size }), className)}
        >
          {showGrabber ? (
            <ArkDrawer.Grabber className="group flex w-full shrink-0 cursor-grab touch-none items-center justify-center py-4 select-none active:cursor-grabbing in-data-[swipe-direction=left]:hidden in-data-[swipe-direction=right]:hidden in-data-[swipe-direction=up]:order-last">
              <ArkDrawer.GrabberIndicator className="bg-border-default group-hover:bg-fg-muted h-1 w-10 rounded-full transition-colors" />
            </ArkDrawer.Grabber>
          ) : null}
          {children}
        </ArkDrawer.Content>
      </ArkDrawer.Positioner>
    </Portal>
  );
}

export function DrawerTitle(props: ArkDrawer.TitleProps) {
  const { className, ...rest } = props;

  return (
    <ArkDrawer.Title
      {...rest}
      className={cn("text-fg-default text-lg font-semibold", className)}
    />
  );
}

export function DrawerDescription(props: ArkDrawer.DescriptionProps) {
  const { className, ...rest } = props;

  return (
    <ArkDrawer.Description
      {...rest}
      className={cn("text-fg-muted text-sm/6 font-semibold", className)}
    />
  );
}

export function DrawerHeader(props: React.ComponentPropsWithoutRef<"header">) {
  const { className, ...rest } = props;

  return <header {...rest} className={cn("p-4 pb-2", className)} />;
}

export function DrawerBody(props: React.ComponentPropsWithoutRef<"div">) {
  const { className, ...rest } = props;

  return (
    <div
      {...rest}
      className={cn("min-h-0 flex-1 gap-2 overflow-auto px-4 py-2", className)}
    />
  );
}

export function DrawerFooter(props: React.ComponentPropsWithoutRef<"footer">) {
  const { className, ...rest } = props;

  return (
    <footer
      {...rest}
      className={cn("flex justify-end gap-2 p-4 pt-2", className)}
    />
  );
}

export function DrawerCloseTrigger(props: ArkDrawer.CloseTriggerProps) {
  const { className, ...rest } = props;

  return (
    <ArkDrawer.CloseTrigger
      {...rest}
      className={cn("absolute inset-e-1 top-1", className)}
    />
  );
}

export function DrawerActionTrigger(props: ArkDrawer.CloseTriggerProps) {
  return <ArkDrawer.CloseTrigger {...props} />;
}

export function DrawerContext(props: ArkDrawer.ContextProps) {
  return <ArkDrawer.Context {...props} />;
}
