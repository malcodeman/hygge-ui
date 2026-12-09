import { Avatar } from "hygge-ui/avatar";
import { Button } from "hygge-ui/button";
import { Card, CardBody, CardFooter } from "hygge-ui/card";
import { Strong, Text } from "hygge-ui/text";
import { LuCheck, LuX } from "react-icons/lu";

export function CardWithAvatarExample() {
  return (
    <Card className="max-w-xs">
      <CardBody className="gap-2">
        <div className="flex items-center gap-2">
          <Avatar
            src="https://images.unsplash.com/photo-1511806754518-53bada35f930"
            size="md"
          />
          <div className="flex flex-col">
            <Strong>Nate Foss</Strong>
            <Text>@natefoss</Text>
          </div>
        </div>
        <Text>
          <Strong>Nate Foss</Strong> has requested to join your team. You can
          approve or decline their request.
        </Text>
      </CardBody>
      <CardFooter>
        <Button variant="ghost" className="flex-1">
          <LuX size={16} /> Decline
        </Button>
        <Button className="flex-1">
          <LuCheck size={16} /> Approve
        </Button>
      </CardFooter>
    </Card>
  );
}
