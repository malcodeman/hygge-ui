import {
  DatePickerContent,
  DatePickerControl,
  DatePickerDayTable,
  DatePickerIndicatorGroup,
  DatePickerInput,
  DatePickerLabel,
  DatePickerMonthSelect,
  DatePickerNextTrigger,
  DatePickerPrevTrigger,
  DatePickerRoot,
  DatePickerTrigger,
  DatePickerView,
  DatePickerViewControl,
  DatePickerYearSelect,
} from "hygge-ui/date-picker";
import { LuCalendar } from "react-icons/lu";

export function DatePickerMonthYearSelectExample() {
  return (
    <DatePickerRoot className="max-w-xs">
      <DatePickerLabel>Date of birth</DatePickerLabel>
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
          <DatePickerViewControl>
            <DatePickerPrevTrigger />
            <div className="flex items-center gap-2">
              <DatePickerMonthSelect />
              <DatePickerYearSelect />
            </div>
            <DatePickerNextTrigger />
          </DatePickerViewControl>
          <DatePickerDayTable />
        </DatePickerView>
      </DatePickerContent>
    </DatePickerRoot>
  );
}
