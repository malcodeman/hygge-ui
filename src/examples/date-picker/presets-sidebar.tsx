import {
  DatePickerContext,
  DatePickerDayTable,
  DatePickerNextTrigger,
  DatePickerPresetTrigger,
  DatePickerPrevTrigger,
  DatePickerRangeText,
  DatePickerRoot,
  DatePickerView,
} from "hygge-ui/date-picker";
import type { DateValue } from "@ark-ui/react/date-picker";
import {
  DateFormatter,
  getLocalTimeZone,
  isSameDay,
  isToday,
  today,
} from "@internationalized/date";

const timeZone = getLocalTimeZone();
const now = today(timeZone);
const tomorrow = now.add({ days: 1 });

const presets = [
  { label: "Today", value: now },
  { label: "Tomorrow", value: tomorrow },
  { label: "Next week", value: now.add({ weeks: 1 }) },
  { label: "2 weeks", value: now.add({ weeks: 2 }) },
  { label: "4 weeks", value: now.add({ weeks: 4 }) },
];

const weekdayFormatter = new DateFormatter("en-US", { weekday: "short" });
const shortDateFormatter = new DateFormatter("en-US", {
  day: "numeric",
  month: "short",
});

function formatShortDate(value: DateValue) {
  const date = value.toDate(timeZone);

  if (isToday(value, timeZone) || isSameDay(value, tomorrow)) {
    return weekdayFormatter.format(date);
  }

  return shortDateFormatter.format(date);
}

export function DatePickerPresetsSidebarExample() {
  return (
    <DatePickerRoot
      inline
      fixedWeeks
      className="border-border-subtle w-fit rounded-lg border"
    >
      <div className="flex flex-col sm:flex-row">
        <div className="border-border-subtle flex flex-col border-b py-2 sm:w-64 sm:border-e sm:border-b-0">
          {presets.map((preset) => (
            <DatePickerContext key={preset.label}>
              {(datePicker) => (
                <DatePickerPresetTrigger
                  value={[preset.value]}
                  data-selected={
                    datePicker.value.length > 0 &&
                    preset.value.compare(datePicker.value[0]) === 0
                      ? ""
                      : undefined
                  }
                  className="data-selected:bg-fg-default/8 h-10 w-full justify-between rounded-none bg-transparent px-4 font-normal"
                >
                  <span>{preset.label}</span>
                  <span className="text-fg-muted">
                    {formatShortDate(preset.value)}
                  </span>
                </DatePickerPresetTrigger>
              )}
            </DatePickerContext>
          ))}
        </div>
        <DatePickerView view="day" className="p-3">
          <div className="flex items-center">
            <DatePickerRangeText className="me-auto ps-4" />
            <DatePickerPrevTrigger />
            <DatePickerNextTrigger />
          </div>
          <DatePickerDayTable />
        </DatePickerView>
      </div>
    </DatePickerRoot>
  );
}
