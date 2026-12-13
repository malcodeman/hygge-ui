import {
  DatePickerClearTrigger,
  DatePickerContent,
  DatePickerContext,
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
import { LuCalendar } from "react-icons/lu";

export function DatePickerClearIconExample() {
  return (
    <DatePickerRoot className="max-w-xs">
      <DatePickerLabel>Date of birth</DatePickerLabel>
      <DatePickerControl>
        <DatePickerInput />
        <DatePickerIndicatorGroup>
          <DatePickerContext>
            {(datePicker) =>
              datePicker.value.length > 0 ? (
                <DatePickerClearTrigger />
              ) : (
                <DatePickerTrigger>
                  <LuCalendar size={16} />
                </DatePickerTrigger>
              )
            }
          </DatePickerContext>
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
