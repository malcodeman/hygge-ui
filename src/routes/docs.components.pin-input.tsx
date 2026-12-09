import { Heading } from "hygge-ui/heading";
import { Code, Text } from "hygge-ui/text";
import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "app/components/page-header";
import { PagePreviewCodeTabs } from "app/components/page-preview-code-tabs";
import { PinInputBasicExample } from "examples/pin-input/basic";
import pinInputBasicCode from "examples/pin-input/basic?raw";
import { PinInputSizesExample } from "examples/pin-input/sizes";
import pinInputSizesCode from "examples/pin-input/sizes?raw";
import { PinInputOneTimeCodeExample } from "examples/pin-input/one-time-code";
import pinInputOneTimeCodeCode from "examples/pin-input/one-time-code?raw";
import { PinInputMaskExample } from "examples/pin-input/mask";
import pinInputMaskCode from "examples/pin-input/mask?raw";
import { PinInputPlaceholderExample } from "examples/pin-input/placeholder";
import pinInputPlaceholderCode from "examples/pin-input/placeholder?raw";
import { PinInputFieldExample } from "examples/pin-input/field";
import pinInputFieldCode from "examples/pin-input/field?raw";
import { PinInputAlphanumericExample } from "examples/pin-input/alphanumeric";
import pinInputAlphanumericCode from "examples/pin-input/alphanumeric?raw";

export const Route = createFileRoute("/docs/components/pin-input")({
  component: PinInputPage,
  head: () => ({
    meta: [
      {
        title: "Pin Input | Hygge UI",
      },
    ],
  }),
});

function PinInputPage() {
  return (
    <>
      <PageHeader
        title="Pin Input"
        description="Used to capture a pin code or otp from the user."
        githubLink="https://github.com/malcodeman/hygge-ui/blob/main/src/hygge-ui/pin-input.tsx"
        className="mb-2"
        verified
      />
      <PagePreviewCodeTabs
        preview={<PinInputBasicExample />}
        code={pinInputBasicCode}
      />
      <Heading level={2} className="mt-10 mb-2">
        Examples
      </Heading>
      <Heading level={3} size="lg" className="mb-2">
        Sizes
      </Heading>
      <Text className="mb-2">
        Use the <Code>size</Code> prop to change the size of the pin input.
      </Text>
      <PagePreviewCodeTabs
        preview={<PinInputSizesExample />}
        code={pinInputSizesCode}
      />
      <Text>
        The pin input sizes are mapped to the <Code>Input</Code> component
        sizes.
      </Text>
      <Heading level={3} size="lg" className="mt-10 mb-2">
        One time code
      </Heading>
      <Text className="mb-2">
        Pass the <Code>otp</Code> prop to the <Code>PinInput</Code> component to
        make the pin input component behave like a one-time code input. This
        helps improve the user experience when entering OTP codes.
      </Text>
      <PagePreviewCodeTabs
        preview={<PinInputOneTimeCodeExample />}
        code={pinInputOneTimeCodeCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Mask
      </Heading>
      <Text className="mb-2">
        Pass the <Code>mask</Code> prop to the <Code>PinInput</Code> component
        to obscure the entered pin code.
      </Text>
      <PagePreviewCodeTabs
        preview={<PinInputMaskExample />}
        code={pinInputMaskCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Placeholder
      </Heading>
      <Text className="mb-2">
        Pass the <Code>placeholder</Code> prop to the <Code>PinInput</Code>{" "}
        component to add a placeholder to the pin input.
      </Text>
      <PagePreviewCodeTabs
        preview={<PinInputPlaceholderExample />}
        code={pinInputPlaceholderCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Field
      </Heading>
      <Text className="mb-2">
        Here's an example of how to compose the <Code>Field</Code> and the{" "}
        <Code>PinInput</Code> components.
      </Text>
      <PagePreviewCodeTabs
        preview={<PinInputFieldExample />}
        code={pinInputFieldCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Alphanumeric
      </Heading>
      <Text className="mb-2">
        Pass the <Code>type</Code> prop to the <Code>PinInput</Code> component
        to allow the user to enter alphanumeric characters. Values can be either{" "}
        <Code>alphanumeric</Code>, <Code>numeric</Code>, or{" "}
        <Code>alphabetic</Code>.
      </Text>
      <PagePreviewCodeTabs
        preview={<PinInputAlphanumericExample />}
        code={pinInputAlphanumericCode}
      />
    </>
  );
}
