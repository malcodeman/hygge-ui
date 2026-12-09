import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "app/components/page-header";
import { PagePreviewCodeTabs } from "app/components/page-preview-code-tabs";
import { Heading } from "hygge-ui/heading";
import { Code, Text } from "hygge-ui/text";
import { CarouselBasicExample } from "examples/carousel/basic";
import carouselBasicCode from "examples/carousel/basic?raw";
import { CarouselIndicatorsExample } from "examples/carousel/indicators";
import carouselIndicatorsCode from "examples/carousel/indicators?raw";
import { CarouselThumbnailIndicatorsExample } from "examples/carousel/thumbnail-indicators";
import carouselThumbnailIndicatorsCode from "examples/carousel/thumbnail-indicators?raw";
import { CarouselSpacingExample } from "examples/carousel/spacing";
import carouselSpacingCode from "examples/carousel/spacing?raw";
import { CarouselVerticalExample } from "examples/carousel/vertical";
import carouselVerticalCode from "examples/carousel/vertical?raw";
import { CarouselMouseDragExample } from "examples/carousel/mouse-drag";
import carouselMouseDragCode from "examples/carousel/mouse-drag?raw";
import { CarouselAutoplayExample } from "examples/carousel/autoplay";
import carouselAutoplayCode from "examples/carousel/autoplay?raw";

export const Route = createFileRoute("/docs/components/carousel")({
  component: CarouselPage,
  head: () => ({
    meta: [
      {
        title: "Carousel | Hygge UI",
      },
    ],
  }),
});

function CarouselPage() {
  return (
    <>
      <PageHeader
        title="Carousel"
        description="Used to cycle through a series of visual content within a container."
        githubLink="https://github.com/malcodeman/hygge-ui/blob/main/src/hygge-ui/carousel.tsx"
        className="mb-2"
        verified
      />
      <PagePreviewCodeTabs
        preview={<CarouselBasicExample />}
        code={carouselBasicCode}
      />
      <Heading level={2} className="mt-10 mb-2">
        Examples
      </Heading>
      <Heading level={3} size="lg" className="mb-2">
        Indicators
      </Heading>
      <Text className="mb-2">
        Use the <Code>CarouselIndicators</Code> component to render visual
        indicators that help users track the progress of the carousel and jump
        to specific slides.
      </Text>
      <PagePreviewCodeTabs
        preview={<CarouselIndicatorsExample />}
        code={carouselIndicatorsCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Thumbnail Indicators
      </Heading>
      <Text className="mb-2">
        Here&apos;s an example that uses an image thumbnail as a custom
        indicator.
      </Text>
      <PagePreviewCodeTabs
        preview={<CarouselThumbnailIndicatorsExample />}
        code={carouselThumbnailIndicatorsCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Spacing
      </Heading>
      <Text className="mb-2">
        Use the <Code>spacing</Code> prop to control the spacing between slides.
      </Text>
      <PagePreviewCodeTabs
        preview={<CarouselSpacingExample />}
        code={carouselSpacingCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Vertical
      </Heading>
      <Text className="mb-2">
        Use the <Code>orientation</Code> prop to <Code>vertical</Code> to
        transform your carousel into a vertical slider.
      </Text>
      <PagePreviewCodeTabs
        preview={<CarouselVerticalExample />}
        code={carouselVerticalCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Mouse Drag
      </Heading>
      <Text className="mb-2">
        Use the <Code>allowMouseDrag</Code> prop to enable mouse dragging on the
        carousel.
      </Text>
      <PagePreviewCodeTabs
        preview={<CarouselMouseDragExample />}
        code={carouselMouseDragCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Autoplay
      </Heading>
      <Text className="mb-2">
        Pass the <Code>autoplay</Code> prop to the <Code>CarouselRoot</Code>{" "}
        component to make the carousel automatically move between slides.
      </Text>
      <PagePreviewCodeTabs
        preview={<CarouselAutoplayExample />}
        code={carouselAutoplayCode}
      />
    </>
  );
}
