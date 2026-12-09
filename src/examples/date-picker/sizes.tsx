import { DatePicker } from "hygge-ui/date-picker";

const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

export function DatePickerSizesExample() {
  return (
    <div className="flex flex-col gap-4">
      {sizes.map((size) => (
        <DatePicker key={size} size={size} label={`Select date - ${size}`} />
      ))}
    </div>
  );
}
