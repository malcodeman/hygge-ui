import { Button } from "hygge-ui/button";
import {
  MenuContent,
  MenuItem,
  MenuRoot,
  MenuTrigger,
  MenuTriggerItem,
} from "hygge-ui/menu";
import { Portal } from "@ark-ui/react/portal";
import { LuChevronRight } from "react-icons/lu";

export function MenuSubmenuExample() {
  return (
    <MenuRoot positioning={{ placement: "right-start" }}>
      <MenuTrigger asChild>
        <Button variant="outline" size="sm">
          Open
        </Button>
      </MenuTrigger>
      <MenuContent>
        <MenuItem value="new-txt">New Text File</MenuItem>
        <MenuItem value="new-file">New File...</MenuItem>
        <MenuRoot positioning={{ placement: "right-start", gutter: 2 }}>
          <MenuTriggerItem>
            Open Recent <LuChevronRight />
          </MenuTriggerItem>
          <Portal>
            <MenuContent>
              <MenuItem value="panda">Panda</MenuItem>
              <MenuItem value="ark">Ark UI</MenuItem>
              <MenuItem value="chakra">Chakra v3</MenuItem>
            </MenuContent>
          </Portal>
        </MenuRoot>
        <MenuItem value="open-file">Open File...</MenuItem>
        <MenuItem value="export">Export</MenuItem>
      </MenuContent>
    </MenuRoot>
  );
}
