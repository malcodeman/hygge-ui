import { Heading } from "hygge-ui/heading";
import { Highlight } from "hygge-ui/highlight";

export function HighlightMultipleExample() {
  return (
    <Heading>
      <Highlight
        query={["spotlight", "emphasize", "accentuate"]}
        text="With the Highlight component, you can spotlight, emphasize and accentuate words."
        colorPalette="teal"
      />
    </Heading>
  );
}
