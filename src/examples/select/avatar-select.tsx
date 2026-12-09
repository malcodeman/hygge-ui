import {
  SelectContent,
  SelectItem,
  SelectLabel,
  SelectRoot,
  SelectTrigger,
  SelectValueText,
} from "hygge-ui/select";
import { createListCollection, useSelectContext } from "@ark-ui/react/select";
import { Avatar } from "hygge-ui/avatar";

function SelectValueMembers() {
  const select = useSelectContext();
  const items = select.selectedItems as Array<{
    name: string;
    avatar: string;
  }>;
  const { name, avatar } = items[0];

  return (
    <SelectValueText placeholder="Select member">
      <div className="flex items-center gap-1">
        <Avatar src={avatar} alt={name} size="2xs" square />
        {name}
      </div>
    </SelectValueText>
  );
}

export function SelectAvatarSelectExample() {
  const members = createListCollection({
    items: [
      {
        name: "Jessica Jones",
        id: "jessica_jones",
        avatar:
          "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100",
      },
      {
        name: "Kenneth Johnson",
        id: "kenneth_johnson",
        avatar:
          "https://images.unsplash.com/photo-1523477800337-966dbabe060b?w=100",
      },
      {
        name: "Kate Wilson",
        id: "kate_wilson",
        avatar:
          "https://images.unsplash.com/photo-1609712409631-dbbb050746d1?w=100",
      },
    ],
    itemToString: (item) => item.name,
    itemToValue: (item) => item.id,
  });

  return (
    <SelectRoot
      collection={members}
      defaultValue={["jessica_jones"]}
      className="max-w-xs"
    >
      <SelectLabel>Select member</SelectLabel>
      <SelectTrigger>
        <SelectValueMembers />
      </SelectTrigger>
      <SelectContent>
        {members.items.map((item) => (
          <SelectItem key={item.id} item={item.id} className="justify-start">
            <Avatar src={item.avatar} alt={item.name} size="2xs" square />
            {item.name}
          </SelectItem>
        ))}
      </SelectContent>
    </SelectRoot>
  );
}
