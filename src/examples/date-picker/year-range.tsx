import {
  DatePickerContent,
  DatePickerControl,
  DatePickerHeader,
  DatePickerIndicatorGroup,
  DatePickerInput,
  DatePickerLabel,
  DatePickerRoot,
  DatePickerTrigger,
  DatePickerView,
  DatePickerYearTable,
} from "hygge-ui/date-picker";
import { LuCalendar } from "react-icons/lu";

export function DatePickerYearRangeExample() {
  return (
    <DatePickerRoot
      selectionMode="range"
      defaultView="year"
      minView="year"
      className="max-w-xs"
    >
      <DatePickerLabel>Select year range</DatePickerLabel>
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
        <DatePickerView view="year">
          <DatePickerHeader />
          <DatePickerYearTable />
        </DatePickerView>
      </DatePickerContent>
    </DatePickerRoot>
  );
}
