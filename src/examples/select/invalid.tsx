import {
  SelectContent,
  SelectItem,
  SelectRoot,
  SelectTrigger,
  SelectValueText,
} from "hygge-ui/select";
import { createListCollection } from "@ark-ui/react/select";
import { Field } from "hygge-ui/field";

export function SelectInvalidExample() {
  const frameworks = createListCollection({
    items: [
      { label: "React.js", value: "react" },
      { label: "Vue.js", value: "vue" },
      { label: "Angular", value: "angular" },
      { label: "Svelte", value: "svelte" },
    ],
  });

  return (
    <Field
      invalid
      label="Select framework"
      errorText="This is an error"
      className="max-w-xs"
    >
      <SelectRoot collection={frameworks}>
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
    </Field>
  );
}
