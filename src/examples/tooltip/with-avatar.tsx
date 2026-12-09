import { Avatar } from "hygge-ui/avatar";
import { Tooltip } from "hygge-ui/tooltip";
import { useId } from "react";

export function TooltipWithAvatarExample() {
  const avatarId = useId();

  return (
    <Tooltip ids={{ trigger: avatarId }} content="Segun Adebayo is online">
      <Avatar ids={{ root: avatarId }} src="https://bit.ly/sage-adebayo" />
    </Tooltip>
  );
}
