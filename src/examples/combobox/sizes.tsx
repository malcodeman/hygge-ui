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

export function ComboboxSizesExample() {
  const { contains } = useFilter({ sensitivity: "base" });
  const { collection: xsCollection, filter: xsFilter } = useListCollection({
    initialItems: frameworks,
    filter: contains,
  });
  const { collection: smCollection, filter: smFilter } = useListCollection({
    initialItems: frameworks,
    filter: contains,
  });
  const { collection: mdCollection, filter: mdFilter } = useListCollection({
    initialItems: frameworks,
    filter: contains,
  });
  const { collection: lgCollection, filter: lgFilter } = useListCollection({
    initialItems: frameworks,
    filter: contains,
  });
  const { collection: xlCollection, filter: xlFilter } = useListCollection({
    initialItems: frameworks,
    filter: contains,
  });

  return (
    <div className="flex max-w-xs flex-col gap-2">
      <ComboboxRoot
        collection={xsCollection}
        onInputValueChange={(e) => xsFilter(e.inputValue)}
        size="xs"
      >
        <ComboboxLabel>Select framework</ComboboxLabel>
        <ComboboxInput placeholder="Type to search" />
        <ComboboxContent>
          {xsCollection.items.map((item) => (
            <ComboboxItem key={item.value} item={item.value}>
              {item.label}
            </ComboboxItem>
          ))}
        </ComboboxContent>
      </ComboboxRoot>
      <ComboboxRoot
        collection={smCollection}
        onInputValueChange={(e) => smFilter(e.inputValue)}
        size="sm"
      >
        <ComboboxLabel>Select framework</ComboboxLabel>
        <ComboboxInput placeholder="Type to search" />
        <ComboboxContent>
          {smCollection.items.map((item) => (
            <ComboboxItem key={item.value} item={item.value}>
              {item.label}
            </ComboboxItem>
          ))}
        </ComboboxContent>
      </ComboboxRoot>
      <ComboboxRoot
        collection={mdCollection}
        onInputValueChange={(e) => mdFilter(e.inputValue)}
        size="md"
      >
        <ComboboxLabel>Select framework</ComboboxLabel>
        <ComboboxInput placeholder="Type to search" />
        <ComboboxContent>
          {mdCollection.items.map((item) => (
            <ComboboxItem key={item.value} item={item.value}>
              {item.label}
            </ComboboxItem>
          ))}
        </ComboboxContent>
      </ComboboxRoot>
      <ComboboxRoot
        collection={lgCollection}
        onInputValueChange={(e) => lgFilter(e.inputValue)}
        size="lg"
      >
        <ComboboxLabel>Select framework</ComboboxLabel>
        <ComboboxInput placeholder="Type to search" />
        <ComboboxContent>
          {lgCollection.items.map((item) => (
            <ComboboxItem key={item.value} item={item.value}>
              {item.label}
            </ComboboxItem>
          ))}
        </ComboboxContent>
      </ComboboxRoot>
      <ComboboxRoot
        collection={xlCollection}
        onInputValueChange={(e) => xlFilter(e.inputValue)}
        size="xl"
      >
        <ComboboxLabel>Select framework</ComboboxLabel>
        <ComboboxInput placeholder="Type to search" />
        <ComboboxContent>
          {xlCollection.items.map((item) => (
            <ComboboxItem key={item.value} item={item.value}>
              {item.label}
            </ComboboxItem>
          ))}
        </ComboboxContent>
      </ComboboxRoot>
    </div>
  );
}
