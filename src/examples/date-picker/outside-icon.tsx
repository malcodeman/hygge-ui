import {
  DatePickerContent,
  DatePickerControl,
  DatePickerDayTable,
  DatePickerHeader,
  DatePickerInput,
  DatePickerLabel,
  DatePickerMonthTable,
  DatePickerRoot,
  DatePickerTrigger,
  DatePickerView,
  DatePickerYearTable,
} from "hygge-ui/date-picker";
import { Button } from "hygge-ui/button";
import { LuCalendar } from "react-icons/lu";

export function DatePickerOutsideIconExample() {
  return (
    <DatePickerRoot className="max-w-xs">
      <DatePickerLabel>Date of birth</DatePickerLabel>
      <DatePickerControl>
        <DatePickerInput />
        <DatePickerTrigger asChild unstyled>
          <Button variant="outline" aria-label="Open calendar">
            <LuCalendar size={16} />
          </Button>
        </DatePickerTrigger>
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
