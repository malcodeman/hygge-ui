import { Heading } from "hygge-ui/heading";
import { Highlight } from "hygge-ui/highlight";
import { Text } from "hygge-ui/text";

export function HeadingHighlightExample() {
  return (
    <div>
      <Heading size="3xl">
        <Highlight
          query="with speed"
          text="Create accessible React apps with speed"
          colorPalette="teal"
        />
      </Heading>
      <Text>
        Hygge UI is a simple, modular and accessible component library that
        gives you the building blocks you need.
      </Text>
    </div>
  );
}
