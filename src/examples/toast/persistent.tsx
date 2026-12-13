import { Button } from "hygge-ui/button";
import { toaster } from "hygge-ui/toast";

export function ToastPersistentExample() {
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() =>
        toaster.create({
          title: "Processing payment",
          description: "Loading toasts stay until they are updated or closed.",
          type: "loading",
          closable: true,
        })
      }
    >
      Show Persistent Toast
    </Button>
  );
}
