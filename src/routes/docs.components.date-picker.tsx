import { Heading } from "hygge-ui/heading";
import { Code, Text } from "hygge-ui/text";
import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "app/components/page-header";
import { PagePreviewCodeTabs } from "app/components/page-preview-code-tabs";
import { DatePickerBasicExample } from "examples/date-picker/basic";
import datePickerBasicCode from "examples/date-picker/basic?raw";
import { DatePickerSizesExample } from "examples/date-picker/sizes";
import datePickerSizesCode from "examples/date-picker/sizes?raw";
import { DatePickerVariantsExample } from "examples/date-picker/variants";
import datePickerVariantsCode from "examples/date-picker/variants?raw";
import { DatePickerDisabledExample } from "examples/date-picker/disabled";
import datePickerDisabledCode from "examples/date-picker/disabled?raw";
import { DatePickerReadOnlyExample } from "examples/date-picker/read-only";
import datePickerReadOnlyCode from "examples/date-picker/read-only?raw";
import { DatePickerDefaultViewExample } from "examples/date-picker/default-view";
import datePickerDefaultViewCode from "examples/date-picker/default-view?raw";
import { DatePickerDefaultValueExample } from "examples/date-picker/default-value";
import datePickerDefaultValueCode from "examples/date-picker/default-value?raw";
import { DatePickerRangeExample } from "examples/date-picker/range";
import datePickerRangeCode from "examples/date-picker/range?raw";
import { DatePickerMultipleExample } from "examples/date-picker/multiple";
import datePickerMultipleCode from "examples/date-picker/multiple?raw";
import { DatePickerMonthPickerExample } from "examples/date-picker/month-picker";
import datePickerMonthPickerCode from "examples/date-picker/month-picker?raw";
import { DatePickerMonthRangeExample } from "examples/date-picker/month-range";
import datePickerMonthRangeCode from "examples/date-picker/month-range?raw";
import { DatePickerYearPickerExample } from "examples/date-picker/year-picker";
import datePickerYearPickerCode from "examples/date-picker/year-picker?raw";
import { DatePickerYearRangeExample } from "examples/date-picker/year-range";
import datePickerYearRangeCode from "examples/date-picker/year-range?raw";
import { DatePickerMinAndMaxExample } from "examples/date-picker/min-and-max";
import datePickerMinAndMaxCode from "examples/date-picker/min-and-max?raw";
import { DatePickerUnavailableDatesExample } from "examples/date-picker/unavailable-dates";
import datePickerUnavailableDatesCode from "examples/date-picker/unavailable-dates?raw";
import { DatePickerFormatAndParseExample } from "examples/date-picker/format-and-parse";
import datePickerFormatAndParseCode from "examples/date-picker/format-and-parse?raw";
import { DatePickerLocalizationExample } from "examples/date-picker/localization";
import datePickerLocalizationCode from "examples/date-picker/localization?raw";
import { DatePickerPersianCalendarExample } from "examples/date-picker/persian-calendar";
import datePickerPersianCalendarCode from "examples/date-picker/persian-calendar?raw";
import { DatePickerMultipleMonthsExample } from "examples/date-picker/multiple-months";
import datePickerMultipleMonthsCode from "examples/date-picker/multiple-months?raw";
import { DatePickerFixedWeeksExample } from "examples/date-picker/fixed-weeks";
import datePickerFixedWeeksCode from "examples/date-picker/fixed-weeks?raw";
import { DatePickerPresetsExample } from "examples/date-picker/presets";
import datePickerPresetsCode from "examples/date-picker/presets?raw";

export const Route = createFileRoute("/docs/components/date-picker")({
  component: DatePickerPage,
  head: () => ({
    meta: [
      {
        title: "Date Picker | Hygge UI",
      },
    ],
  }),
});

function DatePickerPage() {
  return (
    <>
      <PageHeader
        title="Date Picker"
        description="A component that allows users to select a date from a calendar."
        githubLink="https://github.com/malcodeman/hygge-ui/blob/main/src/hygge-ui/date-picker.tsx"
        className="mb-2"
      />
      <PagePreviewCodeTabs
        preview={<DatePickerBasicExample />}
        code={datePickerBasicCode}
      />
      <Heading level={2} className="mt-10 mb-2">
        Examples
      </Heading>
      <Heading level={3} size="lg" className="mb-2">
        Sizes
      </Heading>
      <Text className="mb-2">
        Use the <Code>size</Code> prop to change the size of the date picker.
      </Text>
      <PagePreviewCodeTabs
        preview={<DatePickerSizesExample />}
        code={datePickerSizesCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Variants
      </Heading>
      <Text className="mb-2">
        Use the <Code>variant</Code> prop to change the visual style of the date
        picker.
      </Text>
      <PagePreviewCodeTabs
        preview={<DatePickerVariantsExample />}
        code={datePickerVariantsCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Disabled
      </Heading>
      <Text className="mb-2">
        Use the <Code>disabled</Code> prop to prevent user interaction with the
        date picker.
      </Text>
      <PagePreviewCodeTabs
        preview={<DatePickerDisabledExample />}
        code={datePickerDisabledCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Read Only
      </Heading>
      <Text className="mb-2">
        Use the <Code>readOnly</Code> prop to prevent modification while keeping
        the value visible.
      </Text>
      <PagePreviewCodeTabs
        preview={<DatePickerReadOnlyExample />}
        code={datePickerReadOnlyCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Default View
      </Heading>
      <Text className="mb-2">
        Use the <Code>defaultView</Code> prop to set the initial calendar view
        to "day", "month", or "year".
      </Text>
      <PagePreviewCodeTabs
        preview={<DatePickerDefaultViewExample />}
        code={datePickerDefaultViewCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Default Value
      </Heading>
      <Text className="mb-2">
        Use the <Code>defaultValue</Code> prop to set the initially selected
        date.
      </Text>
      <PagePreviewCodeTabs
        preview={<DatePickerDefaultValueExample />}
        code={datePickerDefaultValueCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Range Selection
      </Heading>
      <Text className="mb-2">
        Set the <Code>selectionMode</Code> prop to "range" to allow selecting a
        start and end date.
      </Text>
      <PagePreviewCodeTabs
        preview={<DatePickerRangeExample />}
        code={datePickerRangeCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Multiple Selection
      </Heading>
      <Text className="mb-2">
        Set the <Code>selectionMode</Code> prop to "multiple" to allow selecting
        multiple dates.
      </Text>
      <PagePreviewCodeTabs
        preview={<DatePickerMultipleExample />}
        code={datePickerMultipleCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Month Picker
      </Heading>
      <Text className="mb-2">
        Set the <Code>defaultView</Code> and <Code>minView</Code> props to
        "month" to restrict the picker to month selection only.
      </Text>
      <PagePreviewCodeTabs
        preview={<DatePickerMonthPickerExample />}
        code={datePickerMonthPickerCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Month Range
      </Heading>
      <Text className="mb-2">
        Set the <Code>selectionMode</Code> prop to "range" and{" "}
        <Code>minView</Code> to "month" to select a month range.
      </Text>
      <PagePreviewCodeTabs
        preview={<DatePickerMonthRangeExample />}
        code={datePickerMonthRangeCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Year Picker
      </Heading>
      <Text className="mb-2">
        Set the <Code>defaultView</Code> and <Code>minView</Code> props to
        "year" to restrict the picker to year selection only.
      </Text>
      <PagePreviewCodeTabs
        preview={<DatePickerYearPickerExample />}
        code={datePickerYearPickerCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Year Range
      </Heading>
      <Text className="mb-2">
        Set the <Code>selectionMode</Code> prop to "range" and{" "}
        <Code>minView</Code> to "year" to select a year range.
      </Text>
      <PagePreviewCodeTabs
        preview={<DatePickerYearRangeExample />}
        code={datePickerYearRangeCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Min/Max
      </Heading>
      <Text className="mb-2">
        Use the <Code>min</Code> and <Code>max</Code> props to restrict date
        selection to a specific range.
      </Text>
      <PagePreviewCodeTabs
        preview={<DatePickerMinAndMaxExample />}
        code={datePickerMinAndMaxCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Unavailable Dates
      </Heading>
      <Text className="mb-2">
        Use the <Code>isDateUnavailable</Code> prop to disable specific dates
        (e.g., weekends, holidays).
      </Text>
      <PagePreviewCodeTabs
        preview={<DatePickerUnavailableDatesExample />}
        code={datePickerUnavailableDatesCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Formatting &amp; Parsing
      </Heading>
      <Text className="mb-2">
        Use the <Code>format</Code> and <Code>parse</Code> props to control how
        dates are displayed and interpreted.
      </Text>
      <PagePreviewCodeTabs
        preview={<DatePickerFormatAndParseExample />}
        code={datePickerFormatAndParseCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Localization
      </Heading>
      <Text className="mb-2">
        Use the <Code>locale</Code> prop to display the calendar in different
        languages and regional formats.
      </Text>
      <PagePreviewCodeTabs
        preview={<DatePickerLocalizationExample />}
        code={datePickerLocalizationCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Persian (Jalali) Calendar
      </Heading>
      <Text className="mb-2">
        Use the <Code>createCalendar</Code> prop with{" "}
        <Code>locale="fa-IR"</Code> to render the Persian (Jalali) calendar.
      </Text>
      <PagePreviewCodeTabs
        preview={<DatePickerPersianCalendarExample />}
        code={datePickerPersianCalendarCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Multiple Months
      </Heading>
      <Text className="mb-2">
        Use the <Code>numOfMonths</Code> prop to display multiple months side by
        side.
      </Text>
      <PagePreviewCodeTabs
        preview={<DatePickerMultipleMonthsExample />}
        code={datePickerMultipleMonthsCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Fixed Weeks
      </Heading>
      <Text className="mb-2">
        Use the <Code>fixedWeeks</Code> prop to always display 6 weeks in the
        calendar, ensuring a consistent height regardless of the month.
      </Text>
      <PagePreviewCodeTabs
        preview={<DatePickerFixedWeeksExample />}
        code={datePickerFixedWeeksCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Presets
      </Heading>
      <Text className="mb-2">
        Use the <Code>presets</Code> prop to add quick-select options like "Last
        7 days" or "This month".
      </Text>
      <PagePreviewCodeTabs
        preview={<DatePickerPresetsExample />}
        code={datePickerPresetsCode}
      />
    </>
  );
}
