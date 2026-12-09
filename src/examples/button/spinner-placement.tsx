import { Button } from "hygge-ui/button";

export function ButtonSpinnerPlacementExample() {
  return (
    <div className="flex gap-2">
      <Button loading loadingText="Loading" spinnerPlacement="start">
        Submit
      </Button>
      <Button loading loadingText="Loading" spinnerPlacement="end">
        Continue
      </Button>
    </div>
  );
}
