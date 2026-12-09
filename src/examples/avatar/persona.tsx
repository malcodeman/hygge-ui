import { Avatar } from "hygge-ui/avatar";
import { Heading } from "hygge-ui/heading";
import { Text } from "hygge-ui/text";

export function AvatarPersonaExample() {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <Avatar size="md" src="https://i.pravatar.cc/300?img=1" />
        <div className="flex flex-col">
          <Heading level={6}>John Mason</Heading>
          <Text>john.mason@example.com</Text>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Avatar size="md" src="https://i.pravatar.cc/300?img=2" />
        <div className="flex flex-col">
          <Heading level={6}>Melissa Jones</Heading>
          <Text>melissa.jones@example.com</Text>
        </div>
      </div>
    </div>
  );
}
