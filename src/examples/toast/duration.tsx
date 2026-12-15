import { Button } from "hygge-ui/button";
import { toaster } from "hygge-ui/toast";

export function ToastDurationExample() {
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() =>
        toaster.create({
          description: "File saved successfully",
          duration: 6000,
        })
      }
    >
      Show Toast
    </Button>
  );
}
