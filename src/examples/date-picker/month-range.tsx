import {
  DatePickerContent,
  DatePickerControl,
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
import { LuCalendar } from "react-icons/lu";

export function DatePickerMonthRangeExample() {
  return (
    <DatePickerRoot
      selectionMode="range"
      defaultView="month"
      minView="month"
      className="max-w-xs"
    >
      <DatePickerLabel>Select range</DatePickerLabel>
      <DatePickerControl>
        <DatePickerInput index={0} />
        <DatePickerInput index={1} />
        <DatePickerIndicatorGroup>
          <DatePickerTrigger>
            <LuCalendar size={16} />
          </DatePickerTrigger>
        </DatePickerIndicatorGroup>
      </DatePickerControl>
      <DatePickerContent>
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
