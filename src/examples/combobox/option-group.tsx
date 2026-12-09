import {
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxItemGroup,
  ComboboxItemGroupLabel,
  ComboboxLabel,
  ComboboxRoot,
} from "hygge-ui/combobox";
import { useListCollection } from "@ark-ui/react/combobox";
import { useFilter } from "@ark-ui/react/locale";

const frameworks = [
  { label: "React", value: "react" },
  { label: "Solid", value: "solid" },
  { label: "Vue", value: "vue" },
  { label: "Angular", value: "angular" },
  { label: "Svelte", value: "svelte" },
  { label: "Preact", value: "preact" },
  { label: "Qwik", value: "qwik" },
  { label: "Lit", value: "lit" },
  { label: "Alpine.js", value: "alpinejs" },
  { label: "Ember", value: "ember" },
  { label: "Next.js", value: "nextjs" },
];

export function ComboboxOptionGroupExample() {
  const { contains } = useFilter({ sensitivity: "base" });
  const { collection, filter } = useListCollection({
    initialItems: frameworks,
    filter: contains,
  });

  return (
    <ComboboxRoot
      collection={collection}
      onInputValueChange={(e) => filter(e.inputValue)}
      className="max-w-xs"
    >
      <ComboboxLabel>Select framework</ComboboxLabel>
      <ComboboxInput placeholder="Type to search" />
      <ComboboxContent>
        <ComboboxItemGroup>
          <ComboboxItemGroupLabel>Popular Frameworks</ComboboxItemGroupLabel>
          <ComboboxItem item="react">React</ComboboxItem>
          <ComboboxItem item="vue">Vue</ComboboxItem>
          <ComboboxItem item="angular">Angular</ComboboxItem>
        </ComboboxItemGroup>
        <ComboboxItemGroup>
          <ComboboxItemGroupLabel>Other Frameworks</ComboboxItemGroupLabel>
          <ComboboxItem item="svelte">Svelte</ComboboxItem>
          <ComboboxItem item="solid">Solid</ComboboxItem>
        </ComboboxItemGroup>
      </ComboboxContent>
    </ComboboxRoot>
  );
}
