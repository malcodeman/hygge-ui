import { DatePicker } from "hygge-ui/date-picker";
import {
  PersianCalendar,
  type CalendarIdentifier,
} from "@internationalized/date";

function createCalendar(identifier: CalendarIdentifier) {
  switch (identifier) {
    case "persian":
      return new PersianCalendar();
    default:
      throw new Error(`Unsupported calendar: ${identifier}`);
  }
}

export function DatePickerPersianCalendarExample() {
  return (
    <DatePicker
      locale="fa-IR"
      createCalendar={createCalendar}
      startOfWeek={6}
      label="تاریخ را انتخاب کنید"
    />
  );
}
