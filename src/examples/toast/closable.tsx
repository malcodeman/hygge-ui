import { Button } from "hygge-ui/button";
import { toaster } from "hygge-ui/toast";

export function ToastClosableExample() {
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() =>
        toaster.create({
          title: "Message sent",
          description: "Your message has been delivered.",
          type: "success",
          closable: true,
        })
      }
    >
      Show Closable Toast
    </Button>
  );
}
