import { Portal } from "@ark-ui/react/portal";
import {
  Toaster as ArkToaster,
  Toast as ArkToast,
  createToaster,
  type CreateToasterReturn,
} from "@ark-ui/react/toast";
import {
  LuCircleAlert,
  LuCircleCheck,
  LuInfo,
  LuLoaderCircle,
  LuTriangleAlert,
  LuX,
} from "react-icons/lu";
import { Button } from "./button";
import { cn } from "./cn";

export const toaster = createToaster({
  placement: "bottom-end",
  overlap: true,
  gap: 16,
  max: 21,
});

type ToasterProps = {
  toaster?: CreateToasterReturn;
};

function renderIcon(
  type:
    | "success"
    | "error"
    | "warning"
    | "loading"
    | "info"
    | (string & {})
    | undefined,
) {
  switch (type) {
    case "success":
      return <LuCircleCheck size={16} className="text-green-fg shrink-0" />;
    case "error":
      return <LuCircleAlert size={16} className="text-red-fg shrink-0" />;
    case "warning":
      return <LuTriangleAlert size={16} className="text-orange-fg shrink-0" />;
    case "loading":
      return <LuLoaderCircle size={16} className="shrink-0 animate-spin" />;
    case "info":
      return <LuInfo size={16} className="text-blue-fg shrink-0" />;
    default:
      return null;
  }
}

export function Toaster(props: ToasterProps) {
  const { toaster: toasterProp = toaster } = props;

  return (
    <Portal>
      <ArkToaster toaster={toasterProp}>
        {(toast) => {
          const icon = renderIcon(toast.type);

          return (
            <ArkToast.Root
              key={toast.id}
              className={cn(
                "border-border-subtle bg-bg-default z-(--z-index) flex h-(--height) w-full max-w-lg min-w-xs translate-x-(--x) translate-y-(--y) scale-(--scale) flex-col items-start gap-1 rounded-lg border py-2 ps-2 opacity-(--opacity) shadow-2xs transition-[translate,scale,opacity,height] duration-400 ease-[cubic-bezier(0.21,1.02,0.73,1)] will-change-[translate,opacity,scale] data-[state=closed]:duration-[400ms,400ms,200ms,400ms] data-[state=closed]:ease-[cubic-bezier(0.06,0.71,0.55,1)]",
                toast.closable ? "pe-10" : "pe-2",
              )}
            >
              {toast.title ? (
                <ArkToast.Title className="text-fg-default flex items-center gap-2 text-sm font-semibold">
                  {icon}
                  {toast.title}
                </ArkToast.Title>
              ) : null}
              {toast.description ? (
                <ArkToast.Description
                  className={cn(
                    "text-fg-muted text-sm font-medium",
                    toast.title ? null : "flex items-center gap-2",
                  )}
                >
                  {toast.title ? null : icon}
                  {toast.description}
                </ArkToast.Description>
              ) : null}
              {toast.action ? (
                <ArkToast.ActionTrigger asChild>
                  <Button variant="outline" size="xs" className="mt-2">
                    {toast.action.label}
                  </Button>
                </ArkToast.ActionTrigger>
              ) : null}
              {toast.closable ? (
                <ArkToast.CloseTrigger asChild>
                  <Button
                    variant="ghost"
                    size="xs"
                    className="absolute end-1 top-1 p-1"
                  >
                    <LuX size={16} />
                  </Button>
                </ArkToast.CloseTrigger>
              ) : null}
            </ArkToast.Root>
          );
        }}
      </ArkToaster>
    </Portal>
  );
}
