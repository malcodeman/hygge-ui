import { Button } from "hygge-ui/button";
import { toaster } from "hygge-ui/toast";

export function ToastWithActionExample() {
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() =>
        toaster.success({
          title: "Update successful",
          description: "File saved successfully to the server",
          action: {
            label: "Undo",
            onClick: () => console.log("Undo"),
          },
        })
      }
    >
      Click me
    </Button>
  );
}
