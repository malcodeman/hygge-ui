import { Button } from "hygge-ui/button";
import { toaster } from "hygge-ui/toast";

export function ToastDurationExample() {
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() =>
        toaster.create({
          description: "This toast closes after 10 seconds",
          type: "info",
          duration: 10000,
        })
      }
    >
      Show Toast For 10s
    </Button>
  );
}
