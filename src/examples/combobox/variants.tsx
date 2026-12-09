import {
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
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

export function ComboboxVariantsExample() {
  const { contains } = useFilter({ sensitivity: "base" });
  const { collection: subtleCollection, filter: subtleFilter } =
    useListCollection({
      initialItems: frameworks,
      filter: contains,
    });
  const { collection: outlineCollection, filter: outlineFilter } =
    useListCollection({
      initialItems: frameworks,
      filter: contains,
    });

  return (
    <div className="flex max-w-xs flex-col gap-2">
      <ComboboxRoot
        variant="subtle"
        collection={subtleCollection}
        onInputValueChange={(e) => subtleFilter(e.inputValue)}
      >
        <ComboboxLabel>Select framework</ComboboxLabel>
        <ComboboxInput placeholder="Type to search" />
        <ComboboxContent>
          {subtleCollection.items.map((item) => (
            <ComboboxItem key={item.value} item={item.value}>
              {item.label}
            </ComboboxItem>
          ))}
        </ComboboxContent>
      </ComboboxRoot>
      <ComboboxRoot
        variant="outline"
        collection={outlineCollection}
        onInputValueChange={(e) => outlineFilter(e.inputValue)}
      >
        <ComboboxLabel>Select framework</ComboboxLabel>
        <ComboboxInput placeholder="Type to search" />
        <ComboboxContent>
          {outlineCollection.items.map((item) => (
            <ComboboxItem key={item.value} item={item.value}>
              {item.label}
            </ComboboxItem>
          ))}
        </ComboboxContent>
      </ComboboxRoot>
    </div>
  );
}
