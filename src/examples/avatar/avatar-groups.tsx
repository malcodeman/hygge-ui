import { Avatar } from "hygge-ui/avatar";

export function AvatarAvatarGroupsExample() {
  return (
    <div className="flex items-center -space-x-2">
      <Avatar
        src="https://i.pravatar.cc/300?img=1"
        className="ring-2 ring-white dark:ring-[#191918]"
      />
      <Avatar
        src="https://i.pravatar.cc/300?img=2"
        className="ring-2 ring-white dark:ring-[#191918]"
      />
      <Avatar
        src="https://i.pravatar.cc/300?img=3"
        className="ring-2 ring-white dark:ring-[#191918]"
      />
    </div>
  );
}
