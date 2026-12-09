import { DatePicker } from "hygge-ui/date-picker";

export function DatePickerYearRangeExample() {
  return (
    <DatePicker
      selectionMode="range"
      defaultView="year"
      minView="year"
      label="Select year range"
    />
  );
}
