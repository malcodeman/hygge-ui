import { Heading } from "hygge-ui/heading";
import { Code, Text } from "hygge-ui/text";
import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "app/components/page-header";
import { PagePreviewCodeTabs } from "app/components/page-preview-code-tabs";
import { SeparatorBasicExample } from "examples/separator/basic";
import separatorBasicCode from "examples/separator/basic?raw";
import { SeparatorVariantsExample } from "examples/separator/variants";
import separatorVariantsCode from "examples/separator/variants?raw";
import { SeparatorSizesExample } from "examples/separator/sizes";
import separatorSizesCode from "examples/separator/sizes?raw";
import { SeparatorLabelExample } from "examples/separator/label";
import separatorLabelCode from "examples/separator/label?raw";
import { SeparatorVerticalExample } from "examples/separator/vertical";
import separatorVerticalCode from "examples/separator/vertical?raw";
import { SeparatorColorExample } from "examples/separator/color";
import separatorColorCode from "examples/separator/color?raw";

export const Route = createFileRoute("/docs/components/separator")({
  component: SeparatorPage,
  head: () => ({
    meta: [
      {
        title: "Separator | Hygge UI",
      },
    ],
  }),
});

function SeparatorPage() {
  return (
    <>
      <PageHeader
        title="Separator"
        description="Used to visually separate content"
        githubLink="https://github.com/malcodeman/hygge-ui/blob/main/src/hygge-ui/separator.tsx"
        className="mb-2"
        verified
      />
      <PagePreviewCodeTabs
        preview={<SeparatorBasicExample />}
        code={separatorBasicCode}
      />
      <Heading level={2} className="mt-10 mb-2">
        Examples
      </Heading>
      <Heading level={3} size="lg" className="mb-2">
        Variants
      </Heading>
      <Text className="mb-2">
        Use the <Code>variant</Code> prop to change the appearance of the
        separator.
      </Text>
      <PagePreviewCodeTabs
        preview={<SeparatorVariantsExample />}
        code={separatorVariantsCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Sizes
      </Heading>
      <Text className="mb-2">
        Use the <Code>size</Code> prop to change the size of the separator.
      </Text>
      <PagePreviewCodeTabs
        preview={<SeparatorSizesExample />}
        code={separatorSizesCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Label
      </Heading>
      <Text className="mb-2">
        Use the <Code>label</Code> prop to add a label to the separator.
      </Text>
      <PagePreviewCodeTabs
        preview={<SeparatorLabelExample />}
        code={separatorLabelCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Vertical
      </Heading>
      <Text className="mb-2">
        Use the <Code>orientation</Code> prop to change the orientation of the
        separator.
      </Text>
      <PagePreviewCodeTabs
        preview={<SeparatorVerticalExample />}
        code={separatorVerticalCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Color
      </Heading>
      <Text className="mb-2">
        Use the <Code>colorPalette</Code> prop to change the color of the
        separator.
      </Text>
      <PagePreviewCodeTabs
        preview={<SeparatorColorExample />}
        code={separatorColorCode}
      />
    </>
  );
}
