import {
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
import { Button } from "hygge-ui/button";
import { LuCalendar } from "react-icons/lu";

export function DatePickerTodayButtonExample() {
  return (
    <DatePickerRoot className="max-w-xs">
      <DatePickerLabel>Date</DatePickerLabel>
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
          <DatePickerContext>
            {(datePicker) => (
              <Button
                variant="subtle"
                size="sm"
                onClick={() => datePicker.selectToday()}
              >
                Today
              </Button>
            )}
          </DatePickerContext>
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
