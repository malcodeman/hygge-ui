import { Heading } from "hygge-ui/heading";
import { Code, Text } from "hygge-ui/text";
import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "app/components/page-header";
import { PagePreviewCodeTabs } from "app/components/page-preview-code-tabs";
import { TextBasicExample } from "examples/text/basic";
import textBasicCode from "examples/text/basic?raw";
import { TextBasicExampleExample } from "examples/text/basic-example";
import textBasicExampleCode from "examples/text/basic-example?raw";
import { TextWithLinkExample } from "examples/text/with-link";
import textWithLinkCode from "examples/text/with-link?raw";
import { TextWithStrongExample } from "examples/text/with-strong";
import textWithStrongCode from "examples/text/with-strong?raw";
import { TextWithCodeExample } from "examples/text/with-code";
import textWithCodeCode from "examples/text/with-code?raw";

export const Route = createFileRoute("/docs/components/text")({
  component: TextPage,
  head: () => ({
    meta: [
      {
        title: "Text | Hygge UI",
      },
    ],
  }),
});

function TextPage() {
  return (
    <>
      <PageHeader
        title="Text"
        description="Used to render text and paragraphs within an interface."
        githubLink="https://github.com/malcodeman/hygge-ui/blob/main/src/hygge-ui/text.tsx"
        className="mb-2"
        verified
      />
      <PagePreviewCodeTabs
        preview={<TextBasicExample />}
        code={textBasicCode}
      />
      <Heading level={2} className="mt-10 mb-2">
        Examples
      </Heading>
      <Heading level={3} size="lg" className="mb-2">
        Basic example
      </Heading>
      <Text className="mb-2">
        Use the <Code>Text</Code> component for any custom paragraph text that
        should match the style of the text built in to your other components.
      </Text>
      <PagePreviewCodeTabs
        className="mb-2"
        preview={<TextBasicExampleExample />}
        code={textBasicExampleCode}
      />
      <Text>
        Paragraphs using <Code>Text</Code> are responsive and automatically
        adapt and automatically adapt to dark mode.
      </Text>
      <Heading level={3} size="lg" className="mt-10 mb-2">
        With link
      </Heading>
      <Text className="mb-2">
        Use the <Code>TextLink</Code> component for any links within a{" "}
        <Code>Text</Code> component.
      </Text>
      <PagePreviewCodeTabs
        preview={<TextWithLinkExample />}
        code={textWithLinkCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        With strong
      </Heading>
      <Text className="mb-2">
        Use the <Code>Strong</Code> component for any text you want to emphasize
        within a <Code>Text</Code> component.
      </Text>
      <PagePreviewCodeTabs
        preview={<TextWithStrongExample />}
        code={textWithStrongCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        With code
      </Heading>
      <Text className="mb-2">
        Use the <Code>Code</Code> component for any inline code symbols within a{" "}
        <Code>Text</Code> component.
      </Text>
      <PagePreviewCodeTabs
        preview={<TextWithCodeExample />}
        code={textWithCodeCode}
      />
    </>
  );
}
