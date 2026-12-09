import { Heading } from "hygge-ui/heading";
import { Code, Text } from "hygge-ui/text";
import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "app/components/page-header";
import { PagePreviewCodeTabs } from "app/components/page-preview-code-tabs";
import { RatingBasicExample } from "examples/rating/basic";
import ratingBasicCode from "examples/rating/basic?raw";
import { RatingDefaultValueExample } from "examples/rating/default-value";
import ratingDefaultValueCode from "examples/rating/default-value?raw";
import { RatingSizesExample } from "examples/rating/sizes";
import ratingSizesCode from "examples/rating/sizes?raw";
import { RatingReadOnlyExample } from "examples/rating/read-only";
import ratingReadOnlyCode from "examples/rating/read-only?raw";
import { RatingLabelExample } from "examples/rating/label";
import ratingLabelCode from "examples/rating/label?raw";
import { RatingLabelPositionExample } from "examples/rating/label-position";
import ratingLabelPositionCode from "examples/rating/label-position?raw";
import { RatingHalfStartExample } from "examples/rating/half-start";
import ratingHalfStartCode from "examples/rating/half-start?raw";
import { RatingColorExample } from "examples/rating/color";
import ratingColorCode from "examples/rating/color?raw";
import { RatingTestimonialExample } from "examples/rating/testimonial";
import ratingTestimonialCode from "examples/rating/testimonial?raw";

export const Route = createFileRoute("/docs/components/rating")({
  component: RatingPage,
  head: () => ({
    meta: [
      {
        title: "Rating | Hygge UI",
      },
    ],
  }),
});

function RatingPage() {
  return (
    <>
      <PageHeader
        title="Rating"
        description="Used to show reviews and ratings in a visual format."
        githubLink="https://github.com/malcodeman/hygge-ui/blob/main/src/hygge-ui/rating.tsx"
        className="mb-2"
        verified
      />
      <PagePreviewCodeTabs
        preview={<RatingBasicExample />}
        code={ratingBasicCode}
      />
      <Heading level={2} className="mt-10 mb-2">
        Examples
      </Heading>
      <Heading level={3} size="lg" className="mb-2">
        Basic
      </Heading>
      <PagePreviewCodeTabs
        preview={<RatingDefaultValueExample />}
        code={ratingDefaultValueCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Sizes
      </Heading>
      <Text className="mb-2">
        Use the <Code>size</Code> prop to change the size of the rating
        component.
      </Text>
      <PagePreviewCodeTabs
        preview={<RatingSizesExample />}
        code={ratingSizesCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        ReadOnly
      </Heading>
      <Text className="mb-2">
        Use the <Code>readOnly</Code> prop to make the rating component
        read-only.
      </Text>
      <PagePreviewCodeTabs
        preview={<RatingReadOnlyExample />}
        code={ratingReadOnlyCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Label
      </Heading>
      <Text className="mb-2">
        Use the <Code>label</Code> prop to add a label to the rating component.
      </Text>
      <PagePreviewCodeTabs
        preview={<RatingLabelExample />}
        code={ratingLabelCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Label Position
      </Heading>
      <Text className="mb-2">
        Here&apos;s an example of how to change the label position to the right.
      </Text>
      <PagePreviewCodeTabs
        preview={<RatingLabelPositionExample />}
        code={ratingLabelPositionCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Half Start
      </Heading>
      <Text className="mb-2">
        Use the <Code>allowHalf</Code> prop to allow half-star ratings.
      </Text>
      <PagePreviewCodeTabs
        preview={<RatingHalfStartExample />}
        code={ratingHalfStartCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Color
      </Heading>
      <Text className="mb-2">
        Use the <Code>colorPalette</Code> prop to change the color of the
        rating.
      </Text>
      <PagePreviewCodeTabs
        preview={<RatingColorExample />}
        code={ratingColorCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Testimonial
      </Heading>
      <Text className="mb-2">
        Use the rating component to show testimonials.
      </Text>
      <PagePreviewCodeTabs
        preview={<RatingTestimonialExample />}
        code={ratingTestimonialCode}
      />
    </>
  );
}
