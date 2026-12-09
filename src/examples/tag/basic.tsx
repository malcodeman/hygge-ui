import { LuX } from "react-icons/lu";
import { Tag } from "hygge-ui/tag";

export function TagBasicExample() {
  return (
    <div className="flex gap-2">
      <Tag>Plain Tag</Tag>
      <Tag>
        Closable Tag <LuX />
      </Tag>
    </div>
  );
}
