import {
  DatePickerContent,
  DatePickerControl,
  DatePickerDayTable,
  DatePickerHeader,
  DatePickerIndicatorGroup,
  DatePickerInput,
  DatePickerLabel,
  DatePickerMonthTable,
  DatePickerPresetTrigger,
  DatePickerRoot,
  DatePickerTrigger,
  DatePickerView,
  DatePickerYearTable,
} from "hygge-ui/date-picker";
import type { DatePickerDateRangePreset } from "@ark-ui/react/date-picker";
import { LuCalendar } from "react-icons/lu";

const presets: { label: string; value: DatePickerDateRangePreset }[] = [
  { label: "Last 7 days", value: "last7Days" },
  { label: "Last 30 days", value: "last30Days" },
  { label: "This month", value: "thisMonth" },
  { label: "Last month", value: "lastMonth" },
  { label: "This year", value: "thisYear" },
  { label: "Last year", value: "lastYear" },
];

export function DatePickerPresetsExample() {
  return (
    <DatePickerRoot selectionMode="range" className="max-w-lg">
      <DatePickerLabel>Select range</DatePickerLabel>
      <DatePickerControl>
        <DatePickerInput index={0} />
        <DatePickerInput index={1} />
        <DatePickerIndicatorGroup>
          <DatePickerTrigger>
            <LuCalendar size={16} />
          </DatePickerTrigger>
        </DatePickerIndicatorGroup>
      </DatePickerControl>
      <DatePickerContent className="w-fit max-w-dvw overflow-auto">
        <div className="flex flex-col gap-3 p-1 sm:flex-row sm:gap-6 sm:p-2">
          <div className="flex min-w-full flex-col gap-1.5 sm:min-w-35 sm:gap-2">
            {presets.map((preset) => (
              <DatePickerPresetTrigger
                key={preset.value}
                value={preset.value}
                className="w-full"
              >
                {preset.label}
              </DatePickerPresetTrigger>
            ))}
          </div>
          <div className="flex min-w-0 flex-1 flex-col">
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
          </div>
        </div>
      </DatePickerContent>
    </DatePickerRoot>
  );
}
