import { Heading } from "hygge-ui/heading";
import { Code, Text } from "hygge-ui/text";
import { PageHeader } from "app/components/page-header";
import { PagePreviewCodeTabs } from "app/components/page-preview-code-tabs";
import { createFileRoute } from "@tanstack/react-router";
import { TagBasicExample } from "examples/tag/basic";
import tagBasicCode from "examples/tag/basic?raw";
import { TagSizesExample } from "examples/tag/sizes";
import tagSizesCode from "examples/tag/sizes?raw";
import { TagColorsExample } from "examples/tag/colors";
import tagColorsCode from "examples/tag/colors?raw";
import { TagAvatarExample } from "examples/tag/avatar";
import tagAvatarCode from "examples/tag/avatar?raw";

export const Route = createFileRoute("/docs/components/tag")({
  component: TagPage,
  head: () => ({
    meta: [
      {
        title: "Tag | Hygge UI",
      },
    ],
  }),
});

function TagPage() {
  return (
    <>
      <PageHeader
        title="Tag"
        description="Used for categorizing or labeling content."
        githubLink="https://github.com/malcodeman/hygge-ui/blob/main/src/hygge-ui/tag.tsx"
        className="mb-2"
        verified
      />
      <PagePreviewCodeTabs preview={<TagBasicExample />} code={tagBasicCode} />
      <Heading level={2} className="mt-10 mb-2">
        Examples
      </Heading>
      <Heading level={3} size="lg" className="mb-2">
        Sizes
      </Heading>
      <Text className="mb-2">
        Use the <Code>size</Code> prop to change the size of the tag.
      </Text>
      <PagePreviewCodeTabs preview={<TagSizesExample />} code={tagSizesCode} />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Colors
      </Heading>
      <Text className="mb-2">
        Use the <Code>colorPalette</Code> prop to change the color of the tag.
      </Text>
      <PagePreviewCodeTabs
        preview={<TagColorsExample />}
        code={tagColorsCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Avatar
      </Heading>
      <Text className="mb-2">
        The tag component has been designed to work well with the{" "}
        <Code>Avatar</Code> component.
      </Text>
      <PagePreviewCodeTabs
        preview={<TagAvatarExample />}
        code={tagAvatarCode}
      />
    </>
  );
}
