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
import type { DateValue } from "@ark-ui/react/date-picker";
import { CalendarDate } from "@internationalized/date";
import { LuCalendar } from "react-icons/lu";

function format(date: DateValue) {
  const day = date.day.toString().padStart(2, "0");
  const month = date.month.toString().padStart(2, "0");
  const year = (date.year % 100).toString().padStart(2, "0");

  return `${day}/${month}/${year}`;
}

function parse(value: string) {
  const fullMatch = value.match(/^(\d{1,2})\/(\d{1,2})\/(\d{2})$/);

  if (fullMatch) {
    const [, day, month, year] = fullMatch.map(Number);

    try {
      return new CalendarDate(year + 2000, month, day);
    } catch {
      return undefined;
    }
  }

  const partialMatch = value.match(/^(\d{1,2})\/(\d{1,2})$/);

  if (partialMatch) {
    const [, day, month] = partialMatch.map(Number);
    const currentYear = new Date().getFullYear();

    try {
      return new CalendarDate(currentYear, month, day);
    } catch {
      return undefined;
    }
  }

  const dayMatch = value.match(/^(\d{1,2})$/);

  if (dayMatch) {
    const [, day] = dayMatch.map(Number);
    const currentYear = new Date().getFullYear();

    return new CalendarDate(currentYear, 1, day);
  }

  return undefined;
}

export function DatePickerFormatAndParseExample() {
  return (
    <DatePickerRoot
      format={format}
      parse={parse}
      placeholder="dd/mm/yy"
      className="max-w-xs"
    >
      <DatePickerLabel>Label</DatePickerLabel>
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
