import { useState } from "react";
import { Button } from "hygge-ui/button";
import { toaster } from "hygge-ui/toast";

export function ToastExternalCloseExample() {
  const [id, setId] = useState<string>();

  return (
    <div className="flex flex-wrap gap-2">
      <Button
        variant="outline"
        size="sm"
        onClick={() =>
          setId(
            toaster.create({
              title: "Uploading files",
              description: "This toast stays until you close it.",
              type: "info",
              duration: Infinity,
            }),
          )
        }
      >
        Show Toast
      </Button>
      <Button
        variant="outline"
        size="sm"
        disabled={!id}
        onClick={() => {
          if (id) toaster.dismiss(id);
          setId(undefined);
        }}
      >
        Close Toast
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={() => {
          toaster.dismiss();
          setId(undefined);
        }}
      >
        Close All Toasts
      </Button>
    </div>
  );
}
