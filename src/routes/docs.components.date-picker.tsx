import { Heading } from "hygge-ui/heading";
import { Code, Text } from "hygge-ui/text";
import { ClientOnly, createFileRoute } from "@tanstack/react-router";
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
import { DatePickerControlledExample } from "examples/date-picker/controlled";
import datePickerControlledCode from "examples/date-picker/controlled?raw";
import { DatePickerRootProviderExample } from "examples/date-picker/root-provider";
import datePickerRootProviderCode from "examples/date-picker/root-provider?raw";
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
import { DatePickerButtonTriggerExample } from "examples/date-picker/button-trigger";
import datePickerButtonTriggerCode from "examples/date-picker/button-trigger?raw";
import { DatePickerOutsideIconExample } from "examples/date-picker/outside-icon";
import datePickerOutsideIconCode from "examples/date-picker/outside-icon?raw";
import { DatePickerInputGroupExample } from "examples/date-picker/input-group";
import datePickerInputGroupCode from "examples/date-picker/input-group?raw";
import { DatePickerClearIconExample } from "examples/date-picker/clear-icon";
import datePickerClearIconCode from "examples/date-picker/clear-icon?raw";
import { DatePickerPlacementExample } from "examples/date-picker/placement";
import datePickerPlacementCode from "examples/date-picker/placement?raw";
import { DatePickerHeaderLayoutExample } from "examples/date-picker/header-layout";
import datePickerHeaderLayoutCode from "examples/date-picker/header-layout?raw";
import { DatePickerMonthYearSelectExample } from "examples/date-picker/month-year-select";
import datePickerMonthYearSelectCode from "examples/date-picker/month-year-select?raw";
import { DatePickerMultipleMonthsExample } from "examples/date-picker/multiple-months";
import datePickerMultipleMonthsCode from "examples/date-picker/multiple-months?raw";
import { DatePickerPresetsExample } from "examples/date-picker/presets";
import datePickerPresetsCode from "examples/date-picker/presets?raw";
import { DatePickerPresetsSidebarExample } from "examples/date-picker/presets-sidebar";
import datePickerPresetsSidebarCode from "examples/date-picker/presets-sidebar?raw";
import { DatePickerTodayButtonExample } from "examples/date-picker/today-button";
import datePickerTodayButtonCode from "examples/date-picker/today-button?raw";
import { DatePickerWithTimeExample } from "examples/date-picker/with-time";
import datePickerWithTimeCode from "examples/date-picker/with-time?raw";
import { DatePickerFormExample } from "examples/date-picker/form";
import datePickerFormCode from "examples/date-picker/form?raw";
import { DatePickerFixedWeeksExample } from "examples/date-picker/fixed-weeks";
import datePickerFixedWeeksCode from "examples/date-picker/fixed-weeks?raw";
import { DatePickerOpenOnClickExample } from "examples/date-picker/open-on-click";
import datePickerOpenOnClickCode from "examples/date-picker/open-on-click?raw";
import { DatePickerFieldExample } from "examples/date-picker/field";
import datePickerFieldCode from "examples/date-picker/field?raw";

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
        Controlled
      </Heading>
      <Text className="mb-2">
        Use the <Code>value</Code> and <Code>onValueChange</Code> props to
        control the selected date.
      </Text>
      <PagePreviewCodeTabs
        preview={<DatePickerControlledExample />}
        code={datePickerControlledCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Store
      </Heading>
      <Text className="mb-2">
        An alternative way to control the date picker is to use the{" "}
        <Code>DatePickerRootProvider</Code> component and the{" "}
        <Code>useDatePicker</Code> store hook.
      </Text>
      <PagePreviewCodeTabs
        preview={<DatePickerRootProviderExample />}
        code={datePickerRootProviderCode}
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
        Button Trigger
      </Heading>
      <Text className="mb-2">
        Replace the default trigger with a styled custom button.
      </Text>
      <PagePreviewCodeTabs
        preview={<DatePickerButtonTriggerExample />}
        code={datePickerButtonTriggerCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Outside Icon
      </Heading>
      <Text className="mb-2">
        Place the trigger icon outside the input field.
      </Text>
      <PagePreviewCodeTabs
        preview={<DatePickerOutsideIconExample />}
        code={datePickerOutsideIconCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Input Group
      </Heading>
      <Text className="mb-2">
        Integrate with <Code>InputGroup</Code> for custom input layouts with
        start/end elements.
      </Text>
      <PagePreviewCodeTabs
        preview={<DatePickerInputGroupExample />}
        code={datePickerInputGroupCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Clear Icon
      </Heading>
      <Text className="mb-2">Add a clear trigger to reset the selection.</Text>
      <PagePreviewCodeTabs
        preview={<DatePickerClearIconExample />}
        code={datePickerClearIconCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Placement
      </Heading>
      <Text className="mb-2">
        Use the <Code>positioning</Code> prop to control the placement of the
        calendar popover.
      </Text>
      <PagePreviewCodeTabs
        preview={<DatePickerPlacementExample />}
        code={datePickerPlacementCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Header Layout
      </Heading>
      <Text className="mb-2">
        Here's an example of customizing the header layout with{" "}
        <Code>DatePickerRangeText</Code> and navigation buttons.
      </Text>
      <PagePreviewCodeTabs
        preview={<DatePickerHeaderLayoutExample />}
        code={datePickerHeaderLayoutCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Month and Year Select
      </Heading>
      <Text className="mb-2">
        Render the <Code>DatePickerMonthSelect</Code> and{" "}
        <Code>DatePickerYearSelect</Code> components for quick month/year
        navigation.
      </Text>
      <PagePreviewCodeTabs
        preview={<DatePickerMonthYearSelectExample />}
        code={datePickerMonthYearSelectCode}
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
        Presets
      </Heading>
      <Text className="mb-2">
        Render the <Code>DatePickerPresetTrigger</Code> component to provide
        quick date selection options.
      </Text>
      <PagePreviewCodeTabs
        preview={<DatePickerPresetsExample />}
        code={datePickerPresetsCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Presets Sidebar
      </Heading>
      <Text className="mb-2">
        Here's an example of a task-management style picker with presets sidebar
        and calendar side by side.
      </Text>
      <PagePreviewCodeTabs
        preview={
          <ClientOnly>
            <DatePickerPresetsSidebarExample />
          </ClientOnly>
        }
        code={datePickerPresetsSidebarCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Today Button
      </Heading>
      <Text className="mb-2">
        Here's an example of adding a footer button to quickly jump to today's
        date.
      </Text>
      <PagePreviewCodeTabs
        preview={<DatePickerTodayButtonExample />}
        code={datePickerTodayButtonCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        With Time
      </Heading>
      <Text className="mb-2">
        Here's an example of combining date selection with a time input for
        datetime picking.
      </Text>
      <PagePreviewCodeTabs
        preview={<DatePickerWithTimeExample />}
        code={datePickerWithTimeCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Form
      </Heading>
      <Text className="mb-2">
        Here's an example of integrating with native form validation.
      </Text>
      <PagePreviewCodeTabs
        preview={<DatePickerFormExample />}
        code={datePickerFormCode}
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
        Open on Click
      </Heading>
      <Text className="mb-2">
        Use the <Code>openOnClick</Code> prop to open the calendar when clicking
        the input field, without needing a separate trigger button.
      </Text>
      <PagePreviewCodeTabs
        preview={<DatePickerOpenOnClickExample />}
        code={datePickerOpenOnClickCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Field
      </Heading>
      <Text className="mb-2">
        The date picker doesn't integrate with <Code>Field</Code> natively yet.
        Use <Code>FieldContext</Code> to wire up the field state manually.
      </Text>
      <PagePreviewCodeTabs
        preview={<DatePickerFieldExample />}
        code={datePickerFieldCode}
      />
    </>
  );
}
