import { Button } from "hygge-ui/button";
import {
  MenuContent,
  MenuItem,
  MenuItemGroup,
  MenuItemGroupLabel,
  MenuRoot,
  MenuSeparator,
  MenuTrigger,
} from "hygge-ui/menu";

export function MenuGroupExample() {
  return (
    <MenuRoot>
      <MenuTrigger asChild>
        <Button variant="outline" size="sm">
          Edit
        </Button>
      </MenuTrigger>
      <MenuContent>
        <MenuItemGroup>
          <MenuItemGroupLabel>Styles</MenuItemGroupLabel>
          <MenuItem value="bold">Bold</MenuItem>
          <MenuItem value="underline">Underline</MenuItem>
        </MenuItemGroup>
        <MenuSeparator />
        <MenuItemGroup>
          <MenuItemGroupLabel>Align</MenuItemGroupLabel>
          <MenuItem value="left">Left</MenuItem>
          <MenuItem value="middle">Middle</MenuItem>
          <MenuItem value="right">Right</MenuItem>
        </MenuItemGroup>
      </MenuContent>
    </MenuRoot>
  );
}
