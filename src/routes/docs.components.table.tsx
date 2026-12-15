import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "app/components/page-header";
import { PagePreviewCodeTabs } from "app/components/page-preview-code-tabs";
import { Heading } from "hygge-ui/heading";
import { Code, ExternalLink, Text } from "hygge-ui/text";
import { TableBasicExample } from "examples/table/basic";
import tableBasicCode from "examples/table/basic?raw";
import { TableSizesExample } from "examples/table/sizes";
import tableSizesCode from "examples/table/sizes?raw";
import { TableVariantsExample } from "examples/table/variants";
import tableVariantsCode from "examples/table/variants?raw";
import { TableStripedExample } from "examples/table/striped";
import tableStripedCode from "examples/table/striped?raw";
import { TableCaptionExample } from "examples/table/caption";
import tableCaptionCode from "examples/table/caption?raw";
import { TableCaptionTopExample } from "examples/table/caption-top";
import tableCaptionTopCode from "examples/table/caption-top?raw";
import { TableColumnBorderExample } from "examples/table/column-border";
import tableColumnBorderCode from "examples/table/column-border?raw";
import { TableOverflowExample } from "examples/table/overflow";
import tableOverflowCode from "examples/table/overflow?raw";
import { TableStickyHeaderExample } from "examples/table/sticky-header";
import tableStickyHeaderCode from "examples/table/sticky-header?raw";
import { TableStickyColumnExample } from "examples/table/sticky-column";
import tableStickyColumnCode from "examples/table/sticky-column?raw";
import { TableStickyHeaderAndColumnExample } from "examples/table/sticky-header-and-column";
import tableStickyHeaderAndColumnCode from "examples/table/sticky-header-and-column?raw";
import { TableHighlightOnHoverExample } from "examples/table/highlight-on-hover";
import tableHighlightOnHoverCode from "examples/table/highlight-on-hover?raw";
import { TablePaginationExample } from "examples/table/pagination";
import tablePaginationCode from "examples/table/pagination?raw";
import { TableSelectionExample } from "examples/table/selection";
import tableSelectionCode from "examples/table/selection?raw";
import { TableActionBarExample } from "examples/table/action-bar";
import tableActionBarCode from "examples/table/action-bar?raw";
import { TableColumnGroupExample } from "examples/table/column-group";
import tableColumnGroupCode from "examples/table/column-group?raw";
import { TableNativeExample } from "examples/table/native";
import tableNativeCode from "examples/table/native?raw";
import { TableTanstackExample } from "examples/table/tanstack";
import tableTanstackCode from "examples/table/tanstack?raw";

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
        Sizes
      </Heading>
      <Text className="mb-2">
        Use the <Code>size</Code> prop to change the size of the table.
      </Text>
      <PagePreviewCodeTabs
        preview={<TableSizesExample />}
        code={tableSizesCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Variants
      </Heading>
      <Text className="mb-2">
        Use the <Code>variant</Code> prop to change the appearance of the table.
      </Text>
      <PagePreviewCodeTabs
        preview={<TableVariantsExample />}
        code={tableVariantsCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Striped
      </Heading>
      <Text className="mb-2">
        Use the <Code>striped</Code> prop to add zebra-stripes to the table.
      </Text>
      <PagePreviewCodeTabs
        preview={<TableStripedExample />}
        code={tableStripedCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Caption
      </Heading>
      <Text className="mb-2">
        Use the <Code>TableCaption</Code> component to add a caption to the
        table.
      </Text>
      <PagePreviewCodeTabs
        preview={<TableCaptionExample />}
        code={tableCaptionCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Caption Top
      </Heading>
      <Text className="mb-2">
        Use the <Code>side</Code> prop on <Code>TableCaption</Code> to position
        the caption at the top of the table.
      </Text>
      <PagePreviewCodeTabs
        preview={<TableCaptionTopExample />}
        code={tableCaptionTopCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Column Border
      </Heading>
      <Text className="mb-2">
        Use the <Code>showColumnBorder</Code> prop to add borders between
        columns.
      </Text>
      <PagePreviewCodeTabs
        preview={<TableColumnBorderExample />}
        code={tableColumnBorderCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Overflow
      </Heading>
      <Text className="mb-2">
        Render the <Code>TableScrollArea</Code> component to enable horizontal
        scrolling.
      </Text>
      <PagePreviewCodeTabs
        preview={<TableOverflowExample />}
        code={tableOverflowCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Sticky Header
      </Heading>
      <Text className="mb-2">
        Use the <Code>stickyHeader</Code> prop to make the table header sticky.
      </Text>
      <PagePreviewCodeTabs
        preview={<TableStickyHeaderExample />}
        code={tableStickyHeaderCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Sticky Column
      </Heading>
      <Text className="mb-2">
        Use <Code>sticky</Code> positioning on the first cell of each row to
        keep the column visible during horizontal scrolling.
      </Text>
      <PagePreviewCodeTabs
        preview={<TableStickyColumnExample />}
        code={tableStickyColumnCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Sticky Header and Column
      </Heading>
      <Text className="mb-2">
        Combine <Code>stickyHeader</Code> with sticky cells to create a table
        with both a sticky header and a sticky column. Give the header a higher
        z-index than the sticky cells so it stays on top.
      </Text>
      <PagePreviewCodeTabs
        preview={<TableStickyHeaderAndColumnExample />}
        code={tableStickyHeaderAndColumnCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Highlight on Hover
      </Heading>
      <Text className="mb-2">
        Use the <Code>interactive</Code> prop to highlight rows on hover.
      </Text>
      <PagePreviewCodeTabs
        preview={<TableHighlightOnHoverExample />}
        code={tableHighlightOnHoverCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Pagination
      </Heading>
      <Text className="mb-2">
        Here's an example of how to compose a table with pagination.
      </Text>
      <PagePreviewCodeTabs
        preview={<TablePaginationExample />}
        code={tablePaginationCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Selection
      </Heading>
      <Text className="mb-2">
        Here's an example of how to add row selection with checkboxes to your
        table. Set <Code>data-selected</Code> on a row to highlight it.
      </Text>
      <PagePreviewCodeTabs
        preview={<TableSelectionExample />}
        code={tableSelectionCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Action Bar
      </Heading>
      <Text className="mb-2">
        Here's an example of how to compose a table with an action bar and
        checkboxes. This is useful for showing actions for selected table rows.
      </Text>
      <PagePreviewCodeTabs
        preview={<TableActionBarExample />}
        code={tableActionBarCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Column Group
      </Heading>
      <Text className="mb-2">
        Use the <Code>TableColumnGroup</Code> and <Code>TableColumn</Code>{" "}
        components to distribute the column widths using the html{" "}
        <Code>colgroup</Code> element.
      </Text>
      <PagePreviewCodeTabs
        preview={<TableColumnGroupExample />}
        code={tableColumnGroupCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Native Elements
      </Heading>
      <Text className="mb-2">
        The table styles its descendants, so you can render native HTML elements
        (<Code>thead</Code>, <Code>tbody</Code>, <Code>tr</Code>,{" "}
        <Code>th</Code>, <Code>td</Code>) instead of the table parts.
      </Text>
      <PagePreviewCodeTabs
        preview={<TableNativeExample />}
        code={tableNativeCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        TanStack Table
      </Heading>
      <Text className="mb-2">
        Hygge UI works with{" "}
        <ExternalLink href="https://tanstack.com/table/latest">
          TanStack Table
        </ExternalLink>{" "}
        for advanced table features.
      </Text>
      <PagePreviewCodeTabs
        preview={<TableTanstackExample />}
        code={tableTanstackCode}
      />
    </>
  );
}
