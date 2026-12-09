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
];

export function DatePickerPresetsExample() {
  return (
    <DatePickerRoot selectionMode="range" className="max-w-xs">
      <DatePickerLabel>Select range</DatePickerLabel>
      <DatePickerControl>
        <DatePickerInput index={0} />
        <DatePickerInput index={1} />
        <DatePickerIndicatorGroup>
          <DatePickerTrigger>
            <LuCalendar />
          </DatePickerTrigger>
        </DatePickerIndicatorGroup>
      </DatePickerControl>
      <div className="flex flex-wrap gap-2">
        {presets.map((preset) => (
          <DatePickerPresetTrigger key={preset.value} value={preset.value}>
            {preset.label}
          </DatePickerPresetTrigger>
        ))}
      </div>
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
