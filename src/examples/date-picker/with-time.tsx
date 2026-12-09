import { useState } from "react";
import {
  DatePickerContent,
  DatePickerControl,
  DatePickerDayTable,
  DatePickerHeader,
  DatePickerLabel,
  DatePickerRoot,
  DatePickerTrigger,
  DatePickerView,
} from "hygge-ui/date-picker";
import {
  CalendarDateTime,
  DateFormatter,
  getLocalTimeZone,
} from "@internationalized/date";
import { Button } from "hygge-ui/button";
import { Input } from "hygge-ui/input";
import { LuCalendar } from "react-icons/lu";

const formatter = new DateFormatter("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
});

export function DatePickerWithTimeExample() {
  const [value, setValue] = useState<CalendarDateTime[]>([
    new CalendarDateTime(2025, 1, 29, 14, 30),
  ]);

  const timeValue = value[0]
    ? `${String(value[0].hour).padStart(2, "0")}:${String(value[0].minute).padStart(2, "0")}`
    : "";

  function onTimeChange(event: React.ChangeEvent<HTMLInputElement>) {
    const [hour, minute] = event.currentTarget.value.split(":").map(Number);

    setValue((prev) => {
      const current = prev[0] ?? new CalendarDateTime(2025, 1, 1, 0, 0);

      return [current.set({ hour, minute })];
    });
  }

  return (
    <DatePickerRoot
      value={value}
      onValueChange={(details) => {
        const date = details.value[0];

        if (!date) {
          return setValue([]);
        }

        const time = value[0] ?? { hour: 0, minute: 0 };

        setValue([
          new CalendarDateTime(
            date.year,
            date.month,
            date.day,
            time.hour,
            time.minute,
          ),
        ]);
      }}
      closeOnSelect={false}
      className="max-w-xs"
    >
      <DatePickerLabel>Date and time</DatePickerLabel>
      <DatePickerControl>
        <DatePickerTrigger asChild unstyled>
          <Button
            variant="outline"
            className="w-full justify-between font-normal"
          >
            {value[0]
              ? formatter.format(value[0].toDate(getLocalTimeZone()))
              : "Select date and time"}
            <LuCalendar size={16} />
          </Button>
        </DatePickerTrigger>
      </DatePickerControl>
      <DatePickerContent>
        <DatePickerView view="day">
          <DatePickerHeader />
          <DatePickerDayTable />
          <Input
            type="time"
            variant="outline"
            value={timeValue}
            onChange={onTimeChange}
          />
        </DatePickerView>
      </DatePickerContent>
    </DatePickerRoot>
  );
}
