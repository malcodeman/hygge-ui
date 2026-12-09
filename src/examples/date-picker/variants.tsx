import { DatePicker } from "hygge-ui/date-picker";

const variants = ["outline", "subtle"] as const;

export function DatePickerVariantsExample() {
  return (
    <div className="flex flex-col gap-4">
      {variants.map((variant) => (
        <DatePicker
          key={variant}
          variant={variant}
          label={`Select date - ${variant}`}
        />
      ))}
    </div>
  );
}
