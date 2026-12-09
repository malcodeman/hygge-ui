import { DatePicker } from "hygge-ui/date-picker";

export function DatePickerMultipleExample() {
  return (
    <DatePicker
      selectionMode="multiple"
      label="Date of birth"
      placeholder="Select dates..."
    />
  );
}
