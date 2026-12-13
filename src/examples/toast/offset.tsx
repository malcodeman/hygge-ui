import { createToaster } from "@ark-ui/react/toast";
import { Button } from "hygge-ui/button";
import { Toaster } from "hygge-ui/toast";

const offsetToaster = createToaster({
  placement: "bottom",
  offsets: { left: "20px", top: "20px", right: "20px", bottom: "80px" },
});

export function ToastOffsetExample() {
  return (
    <>
      <Button
        variant="outline"
        size="sm"
        onClick={() =>
          offsetToaster.create({
            description: "This toast sits 80px from the bottom edge",
            type: "info",
          })
        }
      >
        Show Toast
      </Button>
      <Toaster toaster={offsetToaster} />
    </>
  );
}
