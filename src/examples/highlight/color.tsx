import { Highlight } from "hygge-ui/highlight";
import { Text } from "hygge-ui/text";

export function HighlightColorExample() {
  return (
    <div className="grid grid-cols-[8ch_1fr] items-center gap-y-2">
      <Text>gray</Text>
      <Text>
        <Highlight
          query="highlighted"
          text="This is some highlighted text."
          colorPalette="gray"
        />
      </Text>
      <Text>orange</Text>
      <Text>
        <Highlight
          query="highlighted"
          text="This is some highlighted text."
          colorPalette="orange"
        />
      </Text>
      <Text>teal</Text>
      <Text>
        <Highlight
          query="highlighted"
          text="This is some highlighted text."
          colorPalette="teal"
        />
      </Text>
      <Text>green</Text>
      <Text>
        <Highlight
          query="highlighted"
          text="This is some highlighted text."
          colorPalette="green"
        />
      </Text>
      <Text>red</Text>
      <Text>
        <Highlight
          query="highlighted"
          text="This is some highlighted text."
          colorPalette="red"
        />
      </Text>
    </div>
  );
}
