import { LuCheck, LuX } from "react-icons/lu";
import { Tag } from "hygge-ui/tag";

export function TagSizesExample() {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex gap-2">
        <Tag size="xs">Extra Small</Tag>
        <Tag size="xs">
          Extra Small <LuX />
        </Tag>
        <Tag size="xs">
          Extra Small <LuCheck />
        </Tag>
      </div>
      <div className="flex gap-2">
        <Tag size="sm">Small</Tag>
        <Tag size="sm">
          Small <LuX />
        </Tag>
        <Tag size="sm">
          Small <LuCheck />
        </Tag>
      </div>
      <div className="flex gap-2">
        <Tag size="md">Medium</Tag>
        <Tag size="md">
          Medium <LuX />
        </Tag>
        <Tag size="md">
          Medium <LuCheck />
        </Tag>
      </div>
      <div className="flex gap-2">
        <Tag size="lg">Large</Tag>
        <Tag size="lg">
          Large <LuX />
        </Tag>
        <Tag size="lg">
          Large <LuCheck />
        </Tag>
      </div>
      <div className="flex gap-2">
        <Tag size="xl">Extra Large</Tag>
        <Tag size="xl">
          Extra Large <LuX />
        </Tag>
        <Tag size="xl">
          Extra Large <LuCheck />
        </Tag>
      </div>
    </div>
  );
}
