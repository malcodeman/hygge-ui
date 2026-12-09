import { Button } from "hygge-ui/button";

export function ButtonLoadingExample() {
  return (
    <div className="flex gap-2">
      <Button loading>Click me</Button>
      <Button loading loadingText="Saving...">
        Click me
      </Button>
    </div>
  );
}
