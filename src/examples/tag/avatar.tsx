import { Tag } from "hygge-ui/tag";
import { Avatar } from "hygge-ui/avatar";

export function TagAvatarExample() {
  return (
    <div className="flex items-center gap-2">
      <Tag size="xs" className="rounded-full">
        <Avatar src="https://i.pravatar.cc/300?u=1" size="xs" />
        Emily xs
      </Tag>
      <Tag size="sm" className="rounded-full">
        <Avatar src="https://i.pravatar.cc/300?u=1" size="sm" />
        Emily sm
      </Tag>
      <Tag size="md" className="rounded-full">
        <Avatar src="https://i.pravatar.cc/300?u=1" size="md" />
        Emily md
      </Tag>
      <Tag size="lg" className="rounded-full">
        <Avatar src="https://i.pravatar.cc/300?u=1" size="lg" />
        Emily lg
      </Tag>
      <Tag size="xl" className="rounded-full">
        <Avatar src="https://i.pravatar.cc/300?u=1" size="xl" />
        Emily xl
      </Tag>
    </div>
  );
}
