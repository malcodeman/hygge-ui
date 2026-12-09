import { Alert } from "hygge-ui/alert";

export function AlertDescriptionExample() {
  return (
    <Alert
      status="error"
      showIndicator
      title="Invalid Fields"
      description="Your form has some errors. Please fix them and try again."
    />
  );
}
