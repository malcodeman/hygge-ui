import { useState } from "react";
import { Button } from "hygge-ui/button";
import { toaster } from "hygge-ui/toast";

export function ToastLifecycleExample() {
  const [statuses, setStatuses] = useState<string[]>([]);

  return (
    <div className="flex flex-col items-start gap-2">
      <div className="flex flex-wrap gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() =>
            toaster.create({
              description: "Watch the log below",
              type: "info",
              onStatusChange: (details) => {
                setStatuses((prev) => [...prev, details.status]);
              },
            })
          }
        >
          Show Toast
        </Button>
        <Button
          variant="ghost"
          size="sm"
          disabled={statuses.length === 0}
          onClick={() => setStatuses([])}
        >
          Reset Log
        </Button>
      </div>
      <ul className="text-fg-muted text-sm">
        {statuses.length === 0 ? <li>No status changes yet</li> : null}
        {statuses.map((status, index) => (
          <li key={index}>{status}</li>
        ))}
      </ul>
    </div>
  );
}
