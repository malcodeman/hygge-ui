import { Heading } from "hygge-ui/heading";
import { Code, Text } from "hygge-ui/text";
import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "app/components/page-header";
import { PagePreviewCodeTabs } from "app/components/page-preview-code-tabs";
import { HighlightBasicExample } from "examples/highlight/basic";
import highlightBasicCode from "examples/highlight/basic?raw";
import { HighlightMultipleExample } from "examples/highlight/multiple";
import highlightMultipleCode from "examples/highlight/multiple?raw";
import { HighlightColorExample } from "examples/highlight/color";
import highlightColorCode from "examples/highlight/color?raw";

export const Route = createFileRoute("/docs/components/highlight")({
  component: HighlightPage,
  head: () => ({
    meta: [
      {
        title: "Highlight | Hygge UI",
      },
    ],
  }),
});

function HighlightPage() {
  return (
    <>
      <PageHeader
        title="Highlight"
        description="Used to highlight substrings of a text."
        githubLink="https://github.com/malcodeman/hygge-ui/blob/main/src/hygge-ui/highlight.tsx"
        className="mb-2"
        verified
      />
      <PagePreviewCodeTabs
        preview={<HighlightBasicExample />}
        code={highlightBasicCode}
      />
      <Heading level={2} className="mt-10 mb-2">
        Examples
      </Heading>
      <Heading level={3} size="lg" className="mb-2">
        Multiple
      </Heading>
      <Text className="mb-2">
        Pass an array of strings to the <Code>query</Code> prop to highlight
        multiple substrings.
      </Text>
      <PagePreviewCodeTabs
        preview={<HighlightMultipleExample />}
        code={highlightMultipleCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Color
      </Heading>
      <Text className="mb-2">
        Use the <Code>colorPalette</Code> prop to change the color of the
        highlighted text.
      </Text>
      <PagePreviewCodeTabs
        preview={<HighlightColorExample />}
        code={highlightColorCode}
      />
    </>
  );
}
