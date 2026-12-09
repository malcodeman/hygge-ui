import {
  DatePickerContent,
  DatePickerControl,
  DatePickerDayTable,
  DatePickerHeader,
  DatePickerIndicatorGroup,
  DatePickerInput,
  DatePickerLabel,
  DatePickerMonthTable,
  DatePickerRootProvider,
  DatePickerTrigger,
  DatePickerView,
  DatePickerYearTable,
} from "hygge-ui/date-picker";
import { useDatePicker } from "@ark-ui/react/date-picker";
import { Text } from "hygge-ui/text";
import { LuCalendar } from "react-icons/lu";

export function DatePickerRootProviderExample() {
  const datePicker = useDatePicker();

  return (
    <div className="flex max-w-xs flex-col gap-4">
      <Text>Selected: {datePicker.valueAsString.join(", ") || "None"}</Text>
      <DatePickerRootProvider value={datePicker}>
        <DatePickerLabel>Select date</DatePickerLabel>
        <DatePickerControl>
          <DatePickerInput />
          <DatePickerIndicatorGroup>
            <DatePickerTrigger>
              <LuCalendar />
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
      </DatePickerRootProvider>
    </div>
  );
}
