import { Highlight } from "hygge-ui/highlight";
import { Text } from "hygge-ui/text";

export function HighlightBasicExample() {
  return (
    <Text>
      <Highlight
        query="spotlight"
        text="With the Highlight component, you can spotlight words."
      />
    </Text>
  );
}
