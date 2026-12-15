import { useId, useState } from "react";
import { LuPause, LuPlay } from "react-icons/lu";
import { Button } from "hygge-ui/button";
import { toaster } from "hygge-ui/toast";

export function ToastPauseAndPlayExample() {
  const id = useId();
  const [paused, setPaused] = useState(false);
  const [shown, setShown] = useState(false);

  function show() {
    toaster.success({
      id,
      title: "This is a success toast",
      onStatusChange: (details) => {
        if (details.status === "visible") {
          setShown(true);
        } else if (details.status === "dismissing") {
          setShown(false);
        }
      },
    });
  }

  function pause() {
    toaster.pause(id);
    setPaused(true);
  }

  function play() {
    toaster.resume(id);
    setPaused(false);
  }

  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="outline" size="sm" onClick={show} disabled={shown}>
        Show Toast
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={pause}
        disabled={!shown || paused}
      >
        <LuPause />
        Pause Toast
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={play}
        disabled={!shown || !paused}
      >
        <LuPlay />
        Play Toast
      </Button>
    </div>
  );
}
