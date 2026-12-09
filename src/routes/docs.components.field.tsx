import { Heading } from "hygge-ui/heading";
import { Code, Text } from "hygge-ui/text";
import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "app/components/page-header";
import { PagePreviewCodeTabs } from "app/components/page-preview-code-tabs";
import { FieldBasicExample } from "examples/field/basic";
import fieldBasicCode from "examples/field/basic?raw";
import { FieldErrorTextExample } from "examples/field/error-text";
import fieldErrorTextCode from "examples/field/error-text?raw";
import { FieldHelperTextExample } from "examples/field/helper-text";
import fieldHelperTextCode from "examples/field/helper-text?raw";
import { FieldDisabledExample } from "examples/field/disabled";
import fieldDisabledCode from "examples/field/disabled?raw";
import { FieldTextareaExample } from "examples/field/textarea";
import fieldTextareaCode from "examples/field/textarea?raw";

export const Route = createFileRoute("/docs/components/field")({
  component: FieldPage,
  head: () => ({
    meta: [
      {
        title: "Field | Hygge UI",
      },
    ],
  }),
});

function FieldPage() {
  return (
    <>
      <PageHeader
        title="Field"
        description="Used to add labels, help text, and error messages to form fields."
        githubLink="https://github.com/malcodeman/hygge-ui/blob/main/src/hygge-ui/field.tsx"
        className="mb-2"
        verified
      />
      <PagePreviewCodeTabs
        preview={<FieldBasicExample />}
        code={fieldBasicCode}
      />
      <Heading level={2} className="mt-10 mb-2">
        Examples
      </Heading>
      <Heading level={3} size="lg" className="mb-2">
        Error text
      </Heading>
      <Text className="mb-2">
        Pass the <Code>invalid</Code> and <Code>errorText</Code> prop to Field
        to indicate that the field is invalid.
      </Text>
      <PagePreviewCodeTabs
        preview={<FieldErrorTextExample />}
        code={fieldErrorTextCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Helper text
      </Heading>
      <Text className="mb-2">
        Pass the <Code>helperText</Code> prop to Field to add helper text to the
        field.
      </Text>
      <PagePreviewCodeTabs
        preview={<FieldHelperTextExample />}
        code={fieldHelperTextCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Disabled
      </Heading>
      <Text className="mb-2">
        Use the <Code>disabled</Code> prop to disable the field.
      </Text>
      <PagePreviewCodeTabs
        preview={<FieldDisabledExample />}
        code={fieldDisabledCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Textarea
      </Heading>
      <Text className="mb-2">
        Here's how to use the field component with a textarea.
      </Text>
      <PagePreviewCodeTabs
        preview={<FieldTextareaExample />}
        code={fieldTextareaCode}
      />
    </>
  );
}
