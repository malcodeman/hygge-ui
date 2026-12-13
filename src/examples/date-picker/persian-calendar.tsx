import {
  DatePickerContent,
  DatePickerControl,
  DatePickerDayTable,
  DatePickerHeader,
  DatePickerIndicatorGroup,
  DatePickerInput,
  DatePickerLabel,
  DatePickerMonthTable,
  DatePickerRoot,
  DatePickerTrigger,
  DatePickerView,
  DatePickerYearTable,
} from "hygge-ui/date-picker";
import {
  PersianCalendar,
  type CalendarIdentifier,
} from "@internationalized/date";
import { LuCalendar } from "react-icons/lu";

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
    <DatePickerRoot
      locale="fa-IR"
      createCalendar={createCalendar}
      startOfWeek={6}
      className="max-w-xs"
    >
      <DatePickerLabel>تاریخ را انتخاب کنید</DatePickerLabel>
      <DatePickerControl>
        <DatePickerInput />
        <DatePickerIndicatorGroup>
          <DatePickerTrigger>
            <LuCalendar size={16} />
          </DatePickerTrigger>
        </DatePickerIndicatorGroup>
      </DatePickerControl>
      <DatePickerContent>
        <DatePickerView view="day">
          <DatePickerHeader />
          <DatePickerDayTable />
        </DatePickerView>
        <DatePickerView view="month">
          <DatePickerHeader />
          <DatePickerMonthTable />
        </DatePickerView>
        <DatePickerView view="year">
          <DatePickerHeader />
          <DatePickerYearTable />
        </DatePickerView>
      </DatePickerContent>
    </DatePickerRoot>
  );
}
