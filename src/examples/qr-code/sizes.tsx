import { QrCode } from "hygge-ui/qr-code";

export function QrCodeSizesExample() {
  return (
    <div className="flex flex-col gap-2">
      <QrCode size="2xs" value="https://www.hygge-ui.com" />
      <QrCode size="xs" value="https://www.hygge-ui.com" />
      <QrCode size="sm" value="https://www.hygge-ui.com" />
      <QrCode size="md" value="https://www.hygge-ui.com" />
      <QrCode size="lg" value="https://www.hygge-ui.com" />
      <QrCode size="xl" value="https://www.hygge-ui.com" />
      <QrCode size="2xl" value="https://www.hygge-ui.com" />
    </div>
  );
}
