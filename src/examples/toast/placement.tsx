import { createToaster } from "@ark-ui/react/toast";
import { Button } from "hygge-ui/button";
import { Toaster } from "hygge-ui/toast";

const topEndToaster = createToaster({
  placement: "top-end",
});

export function ToastPlacementExample() {
  return (
    <>
      <Button
        variant="outline"
        size="sm"
        onClick={() =>
          topEndToaster.create({
            description: "This toast shows in the top-end corner",
            type: "info",
          })
        }
      >
        Show Toast
      </Button>
      <Toaster toaster={topEndToaster} />
    </>
  );
}
