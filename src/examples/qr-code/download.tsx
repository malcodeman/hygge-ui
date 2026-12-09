import { Button } from "hygge-ui/button";
import { QrCode, QrCodeDownloadTrigger } from "hygge-ui/qr-code";

export function QrCodeDownloadExample() {
  return (
    <QrCode value="https://www.hygge-ui.com">
      <QrCodeDownloadTrigger
        asChild
        fileName="qr-code.png"
        mimeType="image/png"
      >
        <Button size="sm">Download</Button>
      </QrCodeDownloadTrigger>
    </QrCode>
  );
}
