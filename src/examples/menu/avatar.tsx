import { Avatar } from "hygge-ui/avatar";
import { MenuContent, MenuItem, MenuRoot, MenuTrigger } from "hygge-ui/menu";

export function MenuAvatarExample() {
  return (
    <MenuRoot positioning={{ placement: "right-end" }}>
      <MenuTrigger>
        <Avatar size="sm" src="https://bit.ly/sage-adebayo" />
      </MenuTrigger>
      <MenuContent>
        <MenuItem value="account">Account</MenuItem>
        <MenuItem value="settings">Settings</MenuItem>
        <MenuItem value="logout">Logout</MenuItem>
      </MenuContent>
    </MenuRoot>
  );
}
