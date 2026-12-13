import { useState } from "react";
import { LuPause, LuPlay } from "react-icons/lu";
import { Button } from "hygge-ui/button";
import { toaster } from "hygge-ui/toast";

export function ToastPauseAndPlayExample() {
  const [id, setId] = useState<string>();
  const [paused, setPaused] = useState(false);

  function show() {
    setPaused(false);
    setId(
      toaster.create({
        description: "Pause me to keep me on screen",
        type: "info",
        duration: 5000,
        onStatusChange: (details) => {
          if (details.status === "unmounted") {
            setId(undefined);
            setPaused(false);
          }
        },
      }),
    );
  }

  function pause() {
    toaster.pause(id);
    setPaused(true);
  }

  function resume() {
    toaster.resume(id);
    setPaused(false);
  }

  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="outline" size="sm" disabled={!!id} onClick={show}>
        Show Toast
      </Button>
      <Button
        variant="outline"
        size="sm"
        disabled={!id || paused}
        onClick={pause}
      >
        <LuPause />
        Pause
      </Button>
      <Button
        variant="outline"
        size="sm"
        disabled={!id || !paused}
        onClick={resume}
      >
        <LuPlay />
        Play
      </Button>
    </div>
  );
}
