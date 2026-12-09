import { Heading } from "hygge-ui/heading";
import { Code, Text } from "hygge-ui/text";
import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "app/components/page-header";
import { PagePreviewCodeTabs } from "app/components/page-preview-code-tabs";
import { TextareaBasicExample } from "examples/textarea/basic";
import textareaBasicCode from "examples/textarea/basic?raw";
import { TextareaVariantsExample } from "examples/textarea/variants";
import textareaVariantsCode from "examples/textarea/variants?raw";
import { TextareaSizesExample } from "examples/textarea/sizes";
import textareaSizesCode from "examples/textarea/sizes?raw";
import { TextareaHelperTextExample } from "examples/textarea/helper-text";
import textareaHelperTextCode from "examples/textarea/helper-text?raw";
import { TextareaErrorTextExample } from "examples/textarea/error-text";
import textareaErrorTextCode from "examples/textarea/error-text?raw";
import { TextareaFieldExample } from "examples/textarea/field";
import textareaFieldCode from "examples/textarea/field?raw";
import { TextareaDisabledExample } from "examples/textarea/disabled";
import textareaDisabledCode from "examples/textarea/disabled?raw";

export const Route = createFileRoute("/docs/components/textarea")({
  component: TextareaPage,
  head: () => ({
    meta: [
      {
        title: "Textarea | Hygge UI",
      },
    ],
  }),
});

function TextareaPage() {
  return (
    <>
      <PageHeader
        title="Textarea"
        description="Used to enter multiple lines of text."
        githubLink="https://github.com/malcodeman/hygge-ui/blob/main/src/hygge-ui/textarea.tsx"
        className="mb-2"
        verified
      />
      <PagePreviewCodeTabs
        preview={<TextareaBasicExample />}
        code={textareaBasicCode}
      />
      <Heading level={2} className="mt-10 mb-2">
        Examples
      </Heading>
      <Heading level={3} size="lg" className="mb-2">
        Variants
      </Heading>
      <Text className="mb-2">
        Use the <Code>variant</Code> prop to change the appearance of the
        textarea.
      </Text>
      <PagePreviewCodeTabs
        preview={<TextareaVariantsExample />}
        code={textareaVariantsCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Sizes
      </Heading>
      <Text className="mb-2">
        Use the <Code>size</Code> prop to change the size of the input.
      </Text>
      <PagePreviewCodeTabs
        preview={<TextareaSizesExample />}
        code={textareaSizesCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Helper Text
      </Heading>
      <Text className="mb-2">
        Pair the textarea with the <Code>Field</Code> component to add helper
        text.
      </Text>
      <PagePreviewCodeTabs
        preview={<TextareaHelperTextExample />}
        code={textareaHelperTextCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Error Text
      </Heading>
      <Text className="mb-2">
        Pair the textarea with the <Code>Field</Code> component to add error
        text.
      </Text>
      <PagePreviewCodeTabs
        preview={<TextareaErrorTextExample />}
        code={textareaErrorTextCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Field
      </Heading>
      <Text className="mb-2">
        Compose the textarea with the <Code>Field</Code> component to add a
        label, helper text, and error text.
      </Text>
      <PagePreviewCodeTabs
        preview={<TextareaFieldExample />}
        code={textareaFieldCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Disabled
      </Heading>
      <Text className="mb-2">
        Use the <Code>disabled</Code> prop to disable the textarea.
      </Text>
      <PagePreviewCodeTabs
        preview={<TextareaDisabledExample />}
        code={textareaDisabledCode}
      />
    </>
  );
}
