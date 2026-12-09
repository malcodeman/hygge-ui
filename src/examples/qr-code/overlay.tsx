import { QrCode } from "hygge-ui/qr-code";

export function QrCodeOverlayExample() {
  return (
    <QrCode
      value="https://www.hygge-ui.com"
      overlay={<img src="https://ark-ui.com/icon-192.png" alt="Ark UI Logo" />}
    />
  );
}
