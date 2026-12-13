import {
  DatePickerContent,
  DatePickerControl,
  DatePickerDayTable,
  DatePickerIndicatorGroup,
  DatePickerInput,
  DatePickerLabel,
  DatePickerNextTrigger,
  DatePickerPrevTrigger,
  DatePickerRangeText,
  DatePickerRoot,
  DatePickerTrigger,
  DatePickerView,
} from "hygge-ui/date-picker";
import { LuCalendar } from "react-icons/lu";

export function DatePickerHeaderLayoutExample() {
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
          <div className="flex items-center">
            <DatePickerRangeText className="me-auto ps-4" />
            <DatePickerPrevTrigger />
            <DatePickerNextTrigger />
          </div>
          <DatePickerDayTable />
        </DatePickerView>
      </DatePickerContent>
    </DatePickerRoot>
  );
}
