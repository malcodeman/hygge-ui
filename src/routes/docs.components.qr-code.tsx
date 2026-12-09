import { Heading } from "hygge-ui/heading";
import { Code, Text } from "hygge-ui/text";
import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "app/components/page-header";
import { PagePreviewCodeTabs } from "app/components/page-preview-code-tabs";
import { QrCodeBasicExample } from "examples/qr-code/basic";
import qrCodeBasicCode from "examples/qr-code/basic?raw";
import { QrCodeSizesExample } from "examples/qr-code/sizes";
import qrCodeSizesCode from "examples/qr-code/sizes?raw";
import { QrCodeOverlayExample } from "examples/qr-code/overlay";
import qrCodeOverlayCode from "examples/qr-code/overlay?raw";
import { QrCodeFillExample } from "examples/qr-code/fill";
import qrCodeFillCode from "examples/qr-code/fill?raw";
import { QrCodeDownloadExample } from "examples/qr-code/download";
import qrCodeDownloadCode from "examples/qr-code/download?raw";
import { QrCodeLoadingExample } from "examples/qr-code/loading";
import qrCodeLoadingCode from "examples/qr-code/loading?raw";

export const Route = createFileRoute("/docs/components/qr-code")({
  component: QrCodePage,
  head: () => ({
    meta: [
      {
        title: "QR Code | Hygge UI",
      },
    ],
  }),
});

function QrCodePage() {
  return (
    <>
      <PageHeader
        title="QR Code"
        description="A component that generates a QR code based on the provided data."
        githubLink="https://github.com/malcodeman/hygge-ui/blob/main/src/hygge-ui/qr-code.tsx"
        className="mb-2"
        verified
      />
      <PagePreviewCodeTabs
        preview={<QrCodeBasicExample />}
        code={qrCodeBasicCode}
      />
      <Heading level={2} className="mt-10 mb-2">
        Examples
      </Heading>
      <Heading level={3} size="lg" className="mb-2">
        Sizes
      </Heading>
      <Text className="mb-2">
        Use the <Code>size</Code> prop to change the size of the QR code.
      </Text>
      <PagePreviewCodeTabs
        preview={<QrCodeSizesExample />}
        code={qrCodeSizesCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Overlay
      </Heading>
      <Text className="mb-2">
        Use the <Code>overlay</Code> prop to add a logo or overlay to the QR
        code. This is useful when you want to brand the QR code.
      </Text>
      <PagePreviewCodeTabs
        preview={<QrCodeOverlayExample />}
        code={qrCodeOverlayCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Fill
      </Heading>
      <Text className="mb-2">
        Use the <Code>fill</Code> prop to set the fill color of the QR code.
      </Text>
      <PagePreviewCodeTabs
        preview={<QrCodeFillExample />}
        code={qrCodeFillCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Download
      </Heading>
      <Text className="mb-2">
        Use the <Code>QrCodeDownloadTrigger</Code> to download the QR code.
      </Text>
      <PagePreviewCodeTabs
        preview={<QrCodeDownloadExample />}
        code={qrCodeDownloadCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Loading
      </Heading>
      <Text className="mb-2">
        Pass the <Code>loading</Code> prop to show a spinner.
      </Text>
      <PagePreviewCodeTabs
        preview={<QrCodeLoadingExample />}
        code={qrCodeLoadingCode}
      />
    </>
  );
}
