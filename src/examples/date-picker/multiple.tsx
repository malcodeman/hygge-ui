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
import type { DateValue } from "@ark-ui/react/date-picker";
import { Tag } from "hygge-ui/tag";
import { LuCalendar, LuX } from "react-icons/lu";

function formatWithDay(date: DateValue) {
  return date.toDate("UTC").toLocaleDateString("en-US", {
    timeZone: "UTC",
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

export function DatePickerMultipleExample() {
  return (
    <DatePickerRoot selectionMode="multiple" className="max-w-sm">
      <DatePickerLabel>Date of birth</DatePickerLabel>
      <DatePickerControl>
        <div className="border-border-default flex min-h-10 w-full flex-wrap items-center gap-2 rounded-sm border py-1.5 ps-2.5 pe-10 text-sm">
          <DatePickerValueText placeholder="Select dates...">
            {({ value, index, remove }) => (
              <Tag key={index} size="sm">
                {formatWithDay(value)}
                <button
                  type="button"
                  aria-label="Remove date"
                  onClick={remove}
                  className="cursor-pointer"
                >
                  <LuX />
                </button>
              </Tag>
            )}
          </DatePickerValueText>
        </div>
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
