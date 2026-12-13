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
      return <LuCircleCheck size={16} className="text-green-fg" />;
    case "error":
      return <LuCircleAlert size={16} className="text-red-fg" />;
    case "warning":
      return <LuTriangleAlert size={16} className="text-orange-fg" />;
    case "loading":
      return <LuLoaderCircle size={16} className="animate-spin" />;
    case "info":
      return <LuInfo size={16} className="text-blue-fg" />;
    default:
      return null;
  }
}

export function Toaster(props: ToasterProps) {
  const { toaster: toasterProp = toaster } = props;

  return (
    <Portal>
      <ArkToaster toaster={toasterProp}>
        {(toast) => (
          <ArkToast.Root
            key={toast.id}
            className="border-border-subtle bg-bg-default z-(--z-index) max-w-lg min-w-2xs translate-x-(--x) translate-y-(--y) scale-(--scale) rounded-lg border p-2 opacity-(--opacity) shadow-2xs transition-transform"
          >
            <div className="flex items-start gap-2">
              <div>{renderIcon(toast.type)}</div>
              <div>
                {toast.title ? (
                  <ArkToast.Title className="text-fg-default text-sm font-semibold">
                    {toast.title}
                  </ArkToast.Title>
                ) : null}
                {toast.description ? (
                  <ArkToast.Description className="text-fg-muted text-sm font-medium">
                    {toast.description}
                  </ArkToast.Description>
                ) : null}
                {toast.action ? (
                  <ArkToast.ActionTrigger asChild className="mt-2">
                    <Button variant="outline">{toast.action.label}</Button>
                  </ArkToast.ActionTrigger>
                ) : null}
              </div>
              {toast.closable ? (
                <ArkToast.CloseTrigger
                  asChild
                  className="ml-auto cursor-pointer"
                >
                  <Button variant="ghost" size="xs">
                    <LuX size={16} />
                  </Button>
                </ArkToast.CloseTrigger>
              ) : null}
            </div>
          </ArkToast.Root>
        )}
      </ArkToaster>
    </Portal>
  );
}
