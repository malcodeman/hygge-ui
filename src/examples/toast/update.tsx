import { useState } from "react";
import { Button } from "hygge-ui/button";
import { toaster } from "hygge-ui/toast";

export function ToastUpdateExample() {
  const [id, setId] = useState<string>();

  return (
    <div className="flex flex-wrap gap-2">
      <Button
        variant="outline"
        size="sm"
        onClick={() =>
          setId(
            toaster.create({
              title: "Deploying",
              description: "Building your project...",
              type: "loading",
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
          if (!id) return;
          toaster.update(id, {
            title: "Deployed",
            description: "Your project is live.",
            type: "success",
            duration: 5000,
          });
          setId(undefined);
        }}
      >
        Update Toast
      </Button>
    </div>
  );
}
