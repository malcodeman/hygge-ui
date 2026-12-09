import { Heading } from "hygge-ui/heading";
import { Text } from "hygge-ui/text";
import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "app/components/page-header";
import { PagePreviewCodeTabs } from "app/components/page-preview-code-tabs";
import { CardBasicExample } from "examples/card/basic";
import cardBasicCode from "examples/card/basic?raw";
import { CardWithinFormExample } from "examples/card/within-form";
import cardWithinFormCode from "examples/card/within-form?raw";
import { CardWithImageExample } from "examples/card/with-image";
import cardWithImageCode from "examples/card/with-image?raw";
import { CardHorizontalExample } from "examples/card/horizontal";
import cardHorizontalCode from "examples/card/horizontal?raw";
import { CardWithAvatarExample } from "examples/card/with-avatar";
import cardWithAvatarCode from "examples/card/with-avatar?raw";

export const Route = createFileRoute("/docs/components/card")({
  component: CardPage,
  head: () => ({
    meta: [
      {
        title: "Card | Hygge UI",
      },
    ],
  }),
});

function CardPage() {
  return (
    <>
      <PageHeader
        title="Card"
        description="Used to display content related to a single subject."
        githubLink="https://github.com/malcodeman/hygge-ui/blob/main/src/hygge-ui/card.tsx"
        className="mb-2"
        verified
      />
      <PagePreviewCodeTabs
        preview={<CardBasicExample />}
        code={cardBasicCode}
      />
      <Heading level={2} className="mt-10 mb-2">
        Examples
      </Heading>
      <Heading level={3} size="lg" className="mb-2">
        Within Form
      </Heading>
      <Text className="mb-2">
        Use the Card component within a form to group related fields together.
      </Text>
      <PagePreviewCodeTabs
        preview={<CardWithinFormExample />}
        code={cardWithinFormCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        With Image
      </Heading>
      <Text className="mb-2">Use the Card component to display an image.</Text>
      <PagePreviewCodeTabs
        preview={<CardWithImageExample />}
        code={cardWithImageCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Horizontal
      </Heading>
      <Text className="mb-2">
        Use the Card component to display content horizontally.
      </Text>
      <PagePreviewCodeTabs
        preview={<CardHorizontalExample />}
        code={cardHorizontalCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        With Avatar
      </Heading>
      <Text className="mb-2">Use the Card component to display an avatar.</Text>
      <PagePreviewCodeTabs
        preview={<CardWithAvatarExample />}
        code={cardWithAvatarCode}
      />
    </>
  );
}
