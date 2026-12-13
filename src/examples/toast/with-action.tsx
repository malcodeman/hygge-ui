import { Button } from "hygge-ui/button";
import { toaster } from "hygge-ui/toast";

export function ToastWithActionExample() {
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() =>
        toaster.create({
          title: "Email archived",
          description: "The email has been moved to your archive.",
          type: "success",
          action: {
            label: "Undo",
            onClick: () => {
              toaster.create({ description: "Email restored", type: "info" });
            },
          },
        })
      }
    >
      Show Toast With Action
    </Button>
  );
}
