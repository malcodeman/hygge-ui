import {
  DatePickerContent,
  DatePickerControl,
  DatePickerDayTable,
  DatePickerHeader,
  DatePickerInput,
  DatePickerLabel,
  DatePickerMonthTable,
  DatePickerRoot,
  DatePickerView,
  DatePickerYearTable,
} from "hygge-ui/date-picker";

export function DatePickerOpenOnClickExample() {
  return (
    <DatePickerRoot openOnClick className="max-w-xs">
      <DatePickerLabel>Date</DatePickerLabel>
      <DatePickerControl>
        <DatePickerInput />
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
