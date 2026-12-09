import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "app/components/page-header";
import { PagePreviewCodeTabs } from "app/components/page-preview-code-tabs";
import { Heading } from "hygge-ui/heading";
import { Code, Text } from "hygge-ui/text";
import { BreadcrumbBasicExample } from "examples/breadcrumb/basic";
import breadcrumbBasicCode from "examples/breadcrumb/basic?raw";
import { BreadcrumbSizesExample } from "examples/breadcrumb/sizes";
import breadcrumbSizesCode from "examples/breadcrumb/sizes?raw";
import { BreadcrumbVariantExample } from "examples/breadcrumb/variant";
import breadcrumbVariantCode from "examples/breadcrumb/variant?raw";
import { BreadcrumbIconExample } from "examples/breadcrumb/icon";
import breadcrumbIconCode from "examples/breadcrumb/icon?raw";

export const Route = createFileRoute("/docs/components/breadcrumb")({
  component: BreadcrumbPage,
  head: () => ({
    meta: [
      {
        title: "Breadcrumb | Hygge UI",
      },
    ],
  }),
});

function BreadcrumbPage() {
  return (
    <>
      <PageHeader
        title="Breadcrumb"
        description="Used to display a page's location within a site's hierarchical structure."
        githubLink="https://github.com/malcodeman/hygge-ui/blob/main/src/hygge-ui/breadcrumb.tsx"
        className="mb-2"
        verified
      />
      <PagePreviewCodeTabs
        preview={<BreadcrumbBasicExample />}
        code={breadcrumbBasicCode}
      />
      <Heading level={2} className="mt-10 mb-2">
        Examples
      </Heading>
      <Heading level={3} size="lg" className="mb-2">
        Sizes
      </Heading>
      <Text className="mb-2">
        Use the <Code>size</Code> prop to change the size of the breadcrumb
        component.
      </Text>
      <PagePreviewCodeTabs
        preview={<BreadcrumbSizesExample />}
        code={breadcrumbSizesCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Variant
      </Heading>
      <Text className="mb-2">
        Use the <Code>variant</Code> prop to change the appearance of the
        breadcrumb component.
      </Text>
      <PagePreviewCodeTabs
        preview={<BreadcrumbVariantExample />}
        code={breadcrumbVariantCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Icon
      </Heading>
      <Text className="mb-2">
        Use the <Code>title</Code> prop to render icons alongside the breadcrumb
        label.
      </Text>
      <PagePreviewCodeTabs
        preview={<BreadcrumbIconExample />}
        code={breadcrumbIconCode}
      />
    </>
  );
}
