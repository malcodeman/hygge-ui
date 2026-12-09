import {
  SelectContent,
  SelectItem,
  SelectLabel,
  SelectRoot,
  SelectTrigger,
  SelectValueText,
} from "hygge-ui/select";
import { createListCollection } from "@ark-ui/react/select";

export function SelectVariantsExample() {
  const frameworks = createListCollection({
    items: [
      { label: "React.js", value: "react" },
      { label: "Vue.js", value: "vue" },
      { label: "Angular", value: "angular" },
      { label: "Svelte", value: "svelte" },
    ],
  });

  return (
    <div className="flex max-w-xs flex-col gap-2">
      <SelectRoot collection={frameworks} variant="subtle">
        <SelectLabel>Select framework - subtle</SelectLabel>
        <SelectTrigger>
          <SelectValueText placeholder="Select framework" />
        </SelectTrigger>
        <SelectContent>
          {frameworks.items.map((item) => (
            <SelectItem key={item.value} item={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </SelectRoot>
      <SelectRoot collection={frameworks} variant="outline">
        <SelectLabel>Select framework - outline</SelectLabel>
        <SelectTrigger>
          <SelectValueText placeholder="Select framework" />
        </SelectTrigger>
        <SelectContent>
          {frameworks.items.map((item) => (
            <SelectItem key={item.value} item={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </SelectRoot>
    </div>
  );
}
