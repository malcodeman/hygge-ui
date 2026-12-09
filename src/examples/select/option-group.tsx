import {
  SelectContent,
  SelectItem,
  SelectItemGroup,
  SelectItemGroupLabel,
  SelectLabel,
  SelectRoot,
  SelectTrigger,
  SelectValueText,
} from "hygge-ui/select";
import { createListCollection } from "@ark-ui/react/select";

export function SelectOptionGroupExample() {
  const frameworks = createListCollection({
    items: [
      { label: "React.js", value: "react" },
      { label: "Vue.js", value: "vue" },
      { label: "Angular", value: "angular" },
      { label: "Svelte", value: "svelte" },
    ],
  });

  return (
    <SelectRoot collection={frameworks} className="max-w-xs">
      <SelectLabel>Select framework</SelectLabel>
      <SelectTrigger>
        <SelectValueText placeholder="Select framework" />
      </SelectTrigger>
      <SelectContent>
        <SelectItemGroup>
          <SelectItemGroupLabel>Popular Frameworks</SelectItemGroupLabel>
          <SelectItem item="react">React.js</SelectItem>
          <SelectItem item="vue">Vue.js</SelectItem>
        </SelectItemGroup>
        <SelectItemGroup>
          <SelectItemGroupLabel>Other Frameworks</SelectItemGroupLabel>
          <SelectItem item="angular">Angular</SelectItem>
          <SelectItem item="svelte">Svelte</SelectItem>
        </SelectItemGroup>
      </SelectContent>
    </SelectRoot>
  );
}
