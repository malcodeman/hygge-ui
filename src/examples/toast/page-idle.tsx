import { createToaster } from "@ark-ui/react/toast";
import { Button } from "hygge-ui/button";
import { Toaster } from "hygge-ui/toast";

const pageIdleToaster = createToaster({
  placement: "top",
  pauseOnPageIdle: true,
});

export function ToastPageIdleExample() {
  return (
    <>
      <Button
        variant="outline"
        size="sm"
        onClick={() =>
          pageIdleToaster.create({
            description: "Switch tabs and come back. This toast waits for you.",
            type: "info",
          })
        }
      >
        Show Toast
      </Button>
      <Toaster toaster={pageIdleToaster} />
    </>
  );
}
