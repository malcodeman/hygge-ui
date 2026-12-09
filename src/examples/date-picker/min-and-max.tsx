import { DatePicker } from "hygge-ui/date-picker";
import { parseDate } from "@ark-ui/react/date-picker";

export function DatePickerMinAndMaxExample() {
  return (
    <DatePicker
      min={parseDate("2025-03-05")}
      max={parseDate("2025-03-31")}
      label="Date of creation"
    />
  );
}
