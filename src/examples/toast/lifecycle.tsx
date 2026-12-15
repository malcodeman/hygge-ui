import { useState } from "react";
import { Button } from "hygge-ui/button";
import { toaster } from "hygge-ui/toast";

export function ToastLifecycleExample() {
  const [statusLog, setStatusLog] = useState<[number, string][]>([]);
  const [dismissed, setDismissed] = useState(true);

  return (
    <div className="flex w-full flex-col items-start gap-2">
      <Button
        disabled={!dismissed}
        variant="outline"
        size="sm"
        onClick={() =>
          toaster.create({
            description: "This is a toast",
            type: "info",
            onStatusChange({ status }) {
              setDismissed(status === "unmounted");
              setStatusLog((prev) => [[Date.now(), status], ...prev]);
            },
          })
        }
      >
        Show Toast
      </Button>
      <div
        role="log"
        className="border-border-subtle flex min-h-25 w-full flex-col gap-2 border p-2"
      >
        {statusLog.map(([time, toastStatus], i) => {
          const date = new Date(time);
          return (
            <pre
              key={i}
              className="text-fg-default flex items-center gap-2 font-mono text-sm"
            >
              {date.toLocaleTimeString()}{" "}
              <span className="font-bold">{toastStatus}</span>
            </pre>
          );
        })}
      </div>
    </div>
  );
}
