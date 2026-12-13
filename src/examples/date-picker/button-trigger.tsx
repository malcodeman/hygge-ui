import {
  DatePickerContent,
  DatePickerControl,
  DatePickerDayTable,
  DatePickerHeader,
  DatePickerIndicatorGroup,
  DatePickerLabel,
  DatePickerMonthTable,
  DatePickerRoot,
  DatePickerTrigger,
  DatePickerValueText,
  DatePickerView,
  DatePickerYearTable,
} from "hygge-ui/date-picker";
import { Button } from "hygge-ui/button";
import { LuCalendar } from "react-icons/lu";

export function DatePickerButtonTriggerExample() {
  return (
    <DatePickerRoot className="max-w-xs">
      <DatePickerLabel>Date of birth</DatePickerLabel>
      <DatePickerControl>
        <DatePickerTrigger asChild>
          <Button
            variant="outline"
            className="w-full justify-start font-normal"
          >
            <DatePickerValueText placeholder="Select date" />
          </Button>
        </DatePickerTrigger>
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
