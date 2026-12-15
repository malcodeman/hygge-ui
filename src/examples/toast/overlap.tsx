import { createToaster } from "@ark-ui/react/toast";
import { Button } from "hygge-ui/button";
import { Toaster } from "hygge-ui/toast";

const overlapToaster = createToaster({
  placement: "top-start",
  overlap: true,
});

export function ToastOverlapExample() {
  return (
    <>
      <Button
        variant="outline"
        size="sm"
        onClick={() =>
          overlapToaster.create({
            description: "Toasts overlap. Hover them to expand the stack.",
            type: "info",
          })
        }
      >
        Show Toast
      </Button>
      <Toaster toaster={overlapToaster} />
    </>
  );
}
