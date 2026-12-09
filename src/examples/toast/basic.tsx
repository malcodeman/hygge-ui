import { Button } from "hygge-ui/button";
import { toaster } from "hygge-ui/toast";

export function ToastBasicExample() {
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() =>
        toaster.create({
          description: "File saved successfully",
          type: "info",
        })
      }
    >
      Show Toast
    </Button>
  );
}
