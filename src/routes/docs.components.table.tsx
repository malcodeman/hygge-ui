import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "app/components/page-header";
import { PagePreviewCodeTabs } from "app/components/page-preview-code-tabs";
import { Heading } from "hygge-ui/heading";
import { Code, Text } from "hygge-ui/text";
import { TableBasicExample } from "examples/table/basic";
import tableBasicCode from "examples/table/basic?raw";
import { TableHighlightOnHoverExample } from "examples/table/highlight-on-hover";
import tableHighlightOnHoverCode from "examples/table/highlight-on-hover?raw";

export const Route = createFileRoute("/docs/components/table")({
  component: TablePage,
  head: () => ({
    meta: [
      {
        title: "Table | Hygge UI",
      },
    ],
  }),
});

function TablePage() {
  return (
    <>
      <PageHeader
        title="Table"
        description="Used to display data in a tabular format."
        githubLink="https://github.com/malcodeman/hygge-ui/blob/main/src/hygge-ui/table.tsx"
        className="mb-2"
      />
      <PagePreviewCodeTabs
        preview={<TableBasicExample />}
        code={tableBasicCode}
      />
      <Heading level={2} className="mt-10 mb-2">
        Examples
      </Heading>
      <Heading level={3} size="lg" className="mb-2">
        Highlight on Hover
      </Heading>
      <Text className="mb-2">
        Use the <Code>interactive</Code> prop to highlight rows on hover.
      </Text>
      <PagePreviewCodeTabs
        preview={<TableHighlightOnHoverExample />}
        code={tableHighlightOnHoverCode}
      />
    </>
  );
}
