import { DatePicker } from "hygge-ui/date-picker";
import type { DateValue } from "@ark-ui/react/date-picker";

function isWeekend(date: DateValue) {
  const dayOfWeek = date.toDate("UTC").getDay();

  return dayOfWeek === 0 || dayOfWeek === 6;
}

export function DatePickerUnavailableDatesExample() {
  return <DatePicker isDateUnavailable={isWeekend} label="Date of birth" />;
}
