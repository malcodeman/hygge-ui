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
import { Button } from "hygge-ui/button";
import { LuCalendar } from "react-icons/lu";

export function DatePickerFormExample() {
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        alert(JSON.stringify({ date: form.get("date") }));
      }}
    >
      <div className="flex max-w-sm flex-col items-start gap-4">
        <DatePickerRoot name="date" className="w-full">
          <DatePickerLabel>Appointment date</DatePickerLabel>
          <DatePickerControl>
            <DatePickerInput required />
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
        <Button size="sm" type="submit">
          Submit
        </Button>
      </div>
    </form>
  );
}
