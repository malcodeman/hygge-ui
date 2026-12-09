import { DatePicker } from "hygge-ui/date-picker";

export function DatePickerMonthRangeExample() {
  return (
    <DatePicker
      selectionMode="range"
      defaultView="month"
      minView="month"
      label="Select range"
    />
  );
}
