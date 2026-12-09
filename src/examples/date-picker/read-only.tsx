import { DatePicker } from "hygge-ui/date-picker";
import { parseDate } from "@ark-ui/react/date-picker";

export function DatePickerReadOnlyExample() {
  return (
    <DatePicker
      readOnly
      defaultValue={[parseDate("2025-03-15")]}
      label="Date of birth"
    />
  );
}
