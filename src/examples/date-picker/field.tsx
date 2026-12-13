import {
  DatePickerContent,
  DatePickerControl,
  DatePickerDayTable,
  DatePickerHeader,
  DatePickerIndicatorGroup,
  DatePickerInput,
  DatePickerMonthTable,
  DatePickerRoot,
  DatePickerTrigger,
  DatePickerView,
  DatePickerYearTable,
} from "hygge-ui/date-picker";
import { useState } from "react";
import { Button } from "hygge-ui/button";
import {
  FieldContext,
  FieldErrorText,
  FieldLabel,
  FieldRoot,
} from "hygge-ui/field";
import { LuCalendar } from "react-icons/lu";

export function DatePickerFieldExample() {
  const [invalid, setInvalid] = useState(false);

  return (
    <div className="flex max-w-xs flex-col items-start gap-6">
      <Button
        variant="outline"
        size="sm"
        onClick={() => setInvalid((prev) => !prev)}
      >
        Toggle Invalid
      </Button>
      <FieldRoot invalid={invalid} className="w-full">
        <FieldLabel>Date of birth</FieldLabel>
        <FieldContext>
          {(field) => (
            <DatePickerRoot
              invalid={field.invalid}
              ids={{
                label: () => field.ids.label,
                input: () => field.ids.control,
              }}
            >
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
          )}
        </FieldContext>
        <FieldErrorText>Date of birth is required</FieldErrorText>
      </FieldRoot>
    </div>
  );
}
