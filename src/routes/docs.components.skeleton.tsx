import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "app/components/page-header";
import { PagePreviewCodeTabs } from "app/components/page-preview-code-tabs";
import { Heading } from "hygge-ui/heading";
import { Code, Text } from "hygge-ui/text";
import { SkeletonBasicExample } from "examples/skeleton/basic";
import skeletonBasicCode from "examples/skeleton/basic?raw";
import { SkeletonFeedExample } from "examples/skeleton/feed";
import skeletonFeedCode from "examples/skeleton/feed?raw";
import { SkeletonTextExample } from "examples/skeleton/text";
import skeletonTextCode from "examples/skeleton/text?raw";

export const Route = createFileRoute("/docs/components/skeleton")({
  component: SkeletonPage,
  head: () => ({
    meta: [
      {
        title: "Skeleton | Hygge UI",
      },
    ],
  }),
});

function SkeletonPage() {
  return (
    <>
      <PageHeader
        title="Skeleton"
        description="Used to render a placeholder while the content is loading."
        githubLink="https://github.com/malcodeman/hygge-ui/blob/main/src/hygge-ui/skeleton.tsx"
        className="mb-2"
        verified
      />
      <PagePreviewCodeTabs
        preview={<SkeletonBasicExample />}
        code={skeletonBasicCode}
      />
      <Heading level={2} className="mt-10 mb-2">
        Examples
      </Heading>
      <Heading level={3} size="lg" className="mb-2">
        Feed
      </Heading>
      <Text className="mb-2">
        Use the <Code>Skeleton</Code> component to create a feed skeleton.
      </Text>
      <PagePreviewCodeTabs
        preview={<SkeletonFeedExample />}
        code={skeletonFeedCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Text
      </Heading>
      <Text className="mb-2">
        Use the <Code>SkeletonText</Code> component to create a skeleton for
        text.
      </Text>
      <PagePreviewCodeTabs
        preview={<SkeletonTextExample />}
        code={skeletonTextCode}
      />
    </>
  );
}
