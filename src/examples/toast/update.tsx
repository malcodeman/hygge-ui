import { Button } from "hygge-ui/button";
import { toaster } from "hygge-ui/toast";

export function ToastUpdateExample() {
  const id = "login-error-toast";

  function show() {
    if (toaster.isVisible(id)) return;
    toaster.loading({
      id,
      title: "Error Connecting...",
      description: "You do not have permissions to perform this action.",
    });
  }

  function update() {
    toaster.update(id, {
      title: "Hooray 🥳🥳🥳!!!",
      description: "You now have permissions to perform this action.",
      type: "success",
      duration: 3000,
    });
  }

  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="outline" size="sm" onClick={show}>
        Show Toast
      </Button>
      <Button variant="outline" size="sm" onClick={update}>
        Update Toast
      </Button>
    </div>
  );
}
