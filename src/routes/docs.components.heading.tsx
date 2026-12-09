import { Heading } from "hygge-ui/heading";
import { Code, Text } from "hygge-ui/text";
import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "app/components/page-header";
import { PagePreviewCodeTabs } from "app/components/page-preview-code-tabs";
import { HeadingBasicExample } from "examples/heading/basic";
import headingBasicCode from "examples/heading/basic?raw";
import { HeadingSizesExample } from "examples/heading/sizes";
import headingSizesCode from "examples/heading/sizes?raw";
import { HeadingHighlightExample } from "examples/heading/highlight";
import headingHighlightCode from "examples/heading/highlight?raw";
import { HeadingCompositionExample } from "examples/heading/composition";
import headingCompositionCode from "examples/heading/composition?raw";

export const Route = createFileRoute("/docs/components/heading")({
  component: HeadingPage,
  head: () => ({
    meta: [
      {
        title: "Heading | Hygge UI",
      },
    ],
  }),
});

function HeadingPage() {
  return (
    <>
      <PageHeader
        title="Heading"
        description="Used to render semantic HTML heading elements."
        githubLink="https://github.com/malcodeman/hygge-ui/blob/main/src/hygge-ui/heading.tsx"
        className="mb-2"
        verified
      />
      <PagePreviewCodeTabs
        preview={<HeadingBasicExample />}
        code={headingBasicCode}
      />
      <Heading level={2} className="mt-10 mb-2">
        Examples
      </Heading>
      <Heading level={3} size="lg" className="mb-2">
        Sizes
      </Heading>
      <Text className="mb-2">
        Use the <Code>size</Code> prop to change the size of the heading
        component.
      </Text>
      <PagePreviewCodeTabs
        preview={<HeadingSizesExample />}
        code={headingSizesCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Highlight
      </Heading>
      <Text className="mb-2">
        Compose the <Code>Heading</Code> component with the{" "}
        <Code>Highlight</Code> component to highlight text.
      </Text>
      <PagePreviewCodeTabs
        preview={<HeadingHighlightExample />}
        code={headingHighlightCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Composition
      </Heading>
      <Text className="mb-2">
        Use the <Code>Heading</Code> component to compose other components.
      </Text>
      <PagePreviewCodeTabs
        preview={<HeadingCompositionExample />}
        code={headingCompositionCode}
      />
    </>
  );
}
