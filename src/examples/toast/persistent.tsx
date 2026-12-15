import { Button } from "hygge-ui/button";
import { toaster } from "hygge-ui/toast";

export function ToastPersistentExample() {
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() =>
        toaster.create({
          description: "File saved successfully",
          type: "loading",
        })
      }
    >
      Show Toast
    </Button>
  );
}
