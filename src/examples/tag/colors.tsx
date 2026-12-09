import { LuCheck, LuX } from "react-icons/lu";
import { Tag } from "hygge-ui/tag";
import { Text } from "hygge-ui/text";

export function TagColorsExample() {
  return (
    <div className="grid grid-cols-[8ch_auto_auto_auto] items-center gap-2">
      <Text>gray</Text>
      <Tag colorPalette="gray">Content</Tag>
      <Tag colorPalette="gray">
        Content <LuX />
      </Tag>
      <Tag colorPalette="gray">
        Content <LuCheck />
      </Tag>
      <Text>orange</Text>
      <Tag colorPalette="orange">Content</Tag>
      <Tag colorPalette="orange">
        Content <LuX />
      </Tag>
      <Tag colorPalette="orange">
        Content <LuCheck />
      </Tag>
      <Text>teal</Text>
      <Tag colorPalette="teal">Content</Tag>
      <Tag colorPalette="teal">
        Content <LuX />
      </Tag>
      <Tag colorPalette="teal">
        Content <LuCheck />
      </Tag>
      <Text>green</Text>
      <Tag colorPalette="green">Content</Tag>
      <Tag colorPalette="green">
        Content <LuX />
      </Tag>
      <Tag colorPalette="green">
        Content <LuCheck />
      </Tag>
      <Text>red</Text>
      <Tag colorPalette="red">Content</Tag>
      <Tag colorPalette="red">
        Content <LuX />
      </Tag>
      <Tag colorPalette="red">
        Content <LuCheck />
      </Tag>
    </div>
  );
}
