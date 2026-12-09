import { Heading } from "hygge-ui/heading";
import { Code, Text } from "hygge-ui/text";
import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "app/components/page-header";
import { PagePreviewCodeTabs } from "app/components/page-preview-code-tabs";
import { CodeBlockBasicExample } from "examples/code-block/basic";
import codeBlockBasicCode from "examples/code-block/basic?raw";
import { CodeBlockSizesExample } from "examples/code-block/sizes";
import codeBlockSizesCode from "examples/code-block/sizes?raw";
import { CodeBlockCopyButtonExample } from "examples/code-block/copy-button";
import codeBlockCopyButtonCode from "examples/code-block/copy-button?raw";

export const Route = createFileRoute("/docs/components/code-block")({
  component: CodeBlockPage,
  head: () => ({
    meta: [
      {
        title: "Code Block | Hygge UI",
      },
    ],
  }),
});

function CodeBlockPage() {
  return (
    <>
      <PageHeader
        title="Code Block"
        description="Used to display and highlight dynamic code blocks."
        githubLink="https://github.com/malcodeman/hygge-ui/blob/main/src/hygge-ui/code-block.tsx"
        className="mb-2"
        verified
      />
      <PagePreviewCodeTabs
        preview={<CodeBlockBasicExample />}
        code={codeBlockBasicCode}
      />
      <Heading level={2} className="mt-10 mb-2">
        Examples
      </Heading>
      <Heading level={3} size="lg" className="mb-2">
        Sizes
      </Heading>
      <Text className="mb-2">
        Use the <Code>size</Code> prop to change the size of the code block
        component.
      </Text>
      <PagePreviewCodeTabs
        preview={<CodeBlockSizesExample />}
        code={codeBlockSizesCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Copy Button
      </Heading>
      <Text className="mb-2">
        Use the <Code>copyButton</Code> prop to add a copy button to the code
        block component.
      </Text>
      <PagePreviewCodeTabs
        preview={<CodeBlockCopyButtonExample />}
        code={codeBlockCopyButtonCode}
      />
    </>
  );
}
