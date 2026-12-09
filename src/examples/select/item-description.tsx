import {
  SelectContent,
  SelectItem,
  SelectItemText,
  SelectLabel,
  SelectRoot,
  SelectTrigger,
  SelectValueText,
} from "hygge-ui/select";
import { createListCollection } from "@ark-ui/react/select";

export function SelectItemDescriptionExample() {
  const plans = createListCollection({
    items: [
      {
        label: "Basic Plan",
        value: "basic",
        description: "$9/month - Perfect for small projects",
      },
      {
        label: "Pro Plan",
        value: "pro",
        description: "$29/month - Advanced features",
      },
      {
        label: "Business Plan",
        value: "business",
        description: "$99/month - Enterprise-grade solutions",
      },
      {
        label: "Enterprise Plan",
        value: "enterprise",
        description: "Custom pricing - Tailored solutions",
      },
    ],
  });

  return (
    <SelectRoot collection={plans} className="max-w-xs">
      <SelectLabel>Select plan</SelectLabel>
      <SelectTrigger>
        <SelectValueText placeholder="Select plan" />
      </SelectTrigger>
      <SelectContent>
        {plans.items.map((item) => (
          <SelectItem key={item.value} item={item.value}>
            <div className="flex flex-col">
              <SelectItemText className="text-fg-default">
                {item.label}
              </SelectItemText>
              <span>{item.description}</span>
            </div>
          </SelectItem>
        ))}
      </SelectContent>
    </SelectRoot>
  );
}
