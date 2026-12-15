import { useRef } from "react";
import { createToaster } from "@ark-ui/react/toast";
import { Button } from "hygge-ui/button";
import { Toaster } from "hygge-ui/toast";

const maxToaster = createToaster({
  placement: "bottom-start",
  max: 3,
});

export function ToastMaxExample() {
  const count = useRef(0);

  return (
    <>
      <Button
        variant="outline"
        size="sm"
        onClick={() => {
          count.current += 1;
          maxToaster.create({
            title: `Toast #${count.current}`,
            description: "Only 3 show at once. The rest wait in a queue.",
            type: "info",
          });
        }}
      >
        Show Toast
      </Button>
      <Toaster toaster={maxToaster} />
    </>
  );
}
