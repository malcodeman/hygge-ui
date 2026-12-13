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
import { useState } from "react";
import { parseDate, type DateValue } from "@ark-ui/react/date-picker";
import { Text } from "hygge-ui/text";
import { LuCalendar } from "react-icons/lu";

export function DatePickerControlledExample() {
  const [value, setValue] = useState<DateValue[]>([parseDate("2026-01-26")]);

  return (
    <div className="flex max-w-xs flex-col gap-4">
      <Text>Selected: {value.map((date) => date.toString()).join(", ")}</Text>
      <DatePickerRoot
        value={value}
        onValueChange={(details) => setValue(details.value)}
      >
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
    </div>
  );
}
