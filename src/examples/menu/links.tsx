import { Button } from "hygge-ui/button";
import { MenuContent, MenuItem, MenuRoot, MenuTrigger } from "hygge-ui/menu";

export function MenuLinksExample() {
  return (
    <MenuRoot>
      <MenuTrigger asChild>
        <Button variant="outline" size="sm">
          Select Anime
        </Button>
      </MenuTrigger>
      <MenuContent>
        <MenuItem value="Naruto" asChild>
          <a href="https://www.crunchyroll.com/naruto" target="_blank">
            Naruto
          </a>
        </MenuItem>
        <MenuItem value="One Piece" asChild>
          <a href="https://www.crunchyroll.com/one-piece" target="_blank">
            One Piece
          </a>
        </MenuItem>
        <MenuItem value="Attack on Titan" asChild>
          <a href="https://www.crunchyroll.com/attack-on-titan" target="_blank">
            Attack on Titan
          </a>
        </MenuItem>
      </MenuContent>
    </MenuRoot>
  );
}
