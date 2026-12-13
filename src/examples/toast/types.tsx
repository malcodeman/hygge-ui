import { Button } from "hygge-ui/button";
import { toaster } from "hygge-ui/toast";

const types = ["success", "error", "warning", "info"] as const;

export function ToastTypesExample() {
  return (
    <div className="flex flex-wrap gap-2">
      {types.map((type) => (
        <Button
          key={type}
          variant="outline"
          size="sm"
          className="capitalize"
          onClick={() =>
            toaster.create({
              title: `Toast type: ${type}`,
              description: "This is how this toast type looks.",
              type,
            })
          }
        >
          {type}
        </Button>
      ))}
    </div>
  );
}
