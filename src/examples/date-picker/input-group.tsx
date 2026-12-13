import {
  DatePickerContent,
  DatePickerControl,
  DatePickerDayTable,
  DatePickerHeader,
  DatePickerInput,
  DatePickerLabel,
  DatePickerMonthTable,
  DatePickerRoot,
  DatePickerTrigger,
  DatePickerView,
  DatePickerYearTable,
} from "hygge-ui/date-picker";
import { InputGroup } from "hygge-ui/input";
import { LuCalendar, LuChevronsUpDown } from "react-icons/lu";

export function DatePickerInputGroupExample() {
  return (
    <DatePickerRoot className="max-w-xs">
      <DatePickerLabel>Date</DatePickerLabel>
      <DatePickerControl>
        <InputGroup
          startElement={<LuCalendar size={16} />}
          endElement={
            <DatePickerTrigger>
              <LuChevronsUpDown size={16} />
            </DatePickerTrigger>
          }
        >
          <DatePickerInput />
        </InputGroup>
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
