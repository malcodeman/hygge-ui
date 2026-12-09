import { Heading } from "hygge-ui/heading";
import { Code, Text } from "hygge-ui/text";
import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "app/components/page-header";
import { PagePreviewCodeTabs } from "app/components/page-preview-code-tabs";
import { PasswordInputBasicExample } from "examples/password-input/basic";
import passwordInputBasicCode from "examples/password-input/basic?raw";
import { PasswordInputSizesExample } from "examples/password-input/sizes";
import passwordInputSizesCode from "examples/password-input/sizes?raw";

export const Route = createFileRoute("/docs/components/password-input")({
  component: PasswordInputPage,
  head: () => ({
    meta: [
      {
        title: "Password Input | Hygge UI",
      },
    ],
  }),
});

function PasswordInputPage() {
  return (
    <>
      <PageHeader
        title="Password Input"
        description="Used to collect passwords."
        githubLink="https://github.com/malcodeman/hygge-ui/blob/main/src/hygge-ui/password-input.tsx"
        className="mb-2"
        verified
      />
      <PagePreviewCodeTabs
        preview={<PasswordInputBasicExample />}
        code={passwordInputBasicCode}
      />
      <Heading level={2} className="mt-10 mb-2">
        Examples
      </Heading>
      <Heading level={3} size="lg" className="mb-2">
        Sizes
      </Heading>
      <Text className="mb-2">
        Use the <Code>size</Code> prop to change the size of the input.
      </Text>
      <PagePreviewCodeTabs
        preview={<PasswordInputSizesExample />}
        code={passwordInputSizesCode}
      />
      <Text>
        The password input sizes are mapped to the <Code>Input</Code> component
        sizes.
      </Text>
    </>
  );
}
