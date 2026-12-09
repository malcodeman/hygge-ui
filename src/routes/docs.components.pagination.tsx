import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "app/components/page-header";
import { PagePreviewCodeTabs } from "app/components/page-preview-code-tabs";
import { Heading } from "hygge-ui/heading";
import { Code, Text } from "hygge-ui/text";
import { PaginationBasicExample } from "examples/pagination/basic";
import paginationBasicCode from "examples/pagination/basic?raw";
import { PaginationSizesExample } from "examples/pagination/sizes";
import paginationSizesCode from "examples/pagination/sizes?raw";
import { PaginationSiblingCountExample } from "examples/pagination/sibling-count";
import paginationSiblingCountCode from "examples/pagination/sibling-count?raw";

export const Route = createFileRoute("/docs/components/pagination")({
  component: PaginationPage,
  head: () => ({
    meta: [
      {
        title: "Pagination | Hygge UI",
      },
    ],
  }),
});

function PaginationPage() {
  return (
    <>
      <PageHeader
        title="Pagination"
        description="Used to navigate through a series of pages."
        githubLink="https://github.com/malcodeman/hygge-ui/blob/main/src/hygge-ui/pagination.tsx"
        className="mb-2"
        verified
      />
      <PagePreviewCodeTabs
        preview={<PaginationBasicExample />}
        code={paginationBasicCode}
      />
      <Heading level={2} className="mt-10 mb-2">
        Examples
      </Heading>
      <Heading level={3} size="lg" className="mb-2">
        Sizes
      </Heading>
      <Text className="mb-2">
        Use the <Code>size</Code> prop to change the size of the pagination.
      </Text>
      <PagePreviewCodeTabs
        preview={<PaginationSizesExample />}
        code={paginationSizesCode}
      />
      <Text>
        The pagination sizes are mapped to the <Code>Button</Code> component
        sizes.
      </Text>
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Sibling Count
      </Heading>
      <Text className="mb-2">
        Use <Code>siblingCount</Code> prop to control the number of sibling
        pages to show before and after the current page.
      </Text>
      <PagePreviewCodeTabs
        preview={<PaginationSiblingCountExample />}
        code={paginationSiblingCountCode}
      />
    </>
  );
}
