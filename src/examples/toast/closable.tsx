import { Button } from "hygge-ui/button";
import { toaster } from "hygge-ui/toast";

export function ToastClosableExample() {
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() =>
        toaster.create({
          description: "File saved successfully",
          type: "info",
          closable: true,
        })
      }
    >
      Show Toast
    </Button>
  );
}
