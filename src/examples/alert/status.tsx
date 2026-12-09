import { Alert } from "hygge-ui/alert";

export function AlertStatusExample() {
  return (
    <div className="flex flex-col gap-2">
      <Alert
        status="error"
        showIndicator
        description="There was an error processing your request"
      />
      <Alert
        status="info"
        showIndicator
        description="Hygge UI is going live on August 30th. Get ready!"
      />
      <Alert
        status="warning"
        showIndicator
        description="Seems your account is about expire, upgrade now"
      />
      <Alert
        status="success"
        showIndicator
        description="Data uploaded to the server. Fire on!"
      />
    </div>
  );
}
