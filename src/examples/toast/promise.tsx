import { Button } from "hygge-ui/button";
import { toaster } from "hygge-ui/toast";

function saveSettings() {
  return new Promise<void>((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() > 0.3) {
        resolve();
      } else {
        reject(new Error("Network error"));
      }
    }, 2000);
  });
}

export function ToastPromiseExample() {
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() =>
        toaster.promise(saveSettings, {
          loading: {
            title: "Saving settings",
            description: "Please wait...",
          },
          success: {
            title: "Settings saved",
            description: "Your changes are live.",
          },
          error: {
            title: "Could not save settings",
            description: "Something went wrong. Please try again.",
          },
        })
      }
    >
      Show Promise Toast
    </Button>
  );
}
