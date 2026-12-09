import { DatePicker } from "hygge-ui/date-picker";
import { parseDate } from "@ark-ui/react/date-picker";

export function DatePickerDefaultValueExample() {
  return <DatePicker defaultValue={[parseDate("2025-01-15")]} />;
}
