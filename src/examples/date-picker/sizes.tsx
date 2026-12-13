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
import { LuCalendar } from "react-icons/lu";

const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

export function DatePickerSizesExample() {
  return (
    <div className="flex max-w-xs flex-col gap-4">
      {sizes.map((size) => (
        <DatePickerRoot key={size} size={size}>
          <DatePickerLabel>Select date - {size}</DatePickerLabel>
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
      ))}
    </div>
  );
}
