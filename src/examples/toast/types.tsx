import { Button } from "hygge-ui/button";
import { toaster } from "hygge-ui/toast";

export function ToastTypesExample() {
  return (
    <div className="flex flex-wrap gap-2">
      {["success", "error", "warning", "info"].map((type) => (
        <Button
          key={type}
          size="sm"
          variant="outline"
          onClick={() =>
            toaster.create({
              title: `Toast status is ${type}`,
              type: type,
            })
          }
        >
          {type}
        </Button>
      ))}
    </div>
  );
}
