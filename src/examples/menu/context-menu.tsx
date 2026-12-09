import {
  MenuContent,
  MenuContextTrigger,
  MenuItem,
  MenuRoot,
} from "hygge-ui/menu";

export function MenuContextMenuExample() {
  return (
    <MenuRoot>
      <MenuContextTrigger className="w-full">
        <div className="border-border-subtle flex h-40 items-center justify-center rounded-lg border-2 border-dashed p-4">
          Right click here
        </div>
      </MenuContextTrigger>
      <MenuContent>
        <MenuItem value="new-txt">New Text File</MenuItem>
        <MenuItem value="new-file">New File...</MenuItem>
        <MenuItem value="new-win">New Window</MenuItem>
        <MenuItem value="open-file">Open File...</MenuItem>
        <MenuItem value="export">Export</MenuItem>
      </MenuContent>
    </MenuRoot>
  );
}
