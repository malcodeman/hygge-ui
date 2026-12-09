import { Heading } from "hygge-ui/heading";
import { Code, Text } from "hygge-ui/text";
import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "app/components/page-header";
import { PagePreviewCodeTabs } from "app/components/page-preview-code-tabs";
import { DatePickerBasicExample } from "examples/date-picker/basic";
import datePickerBasicCode from "examples/date-picker/basic?raw";
import { DatePickerDefaultValueExample } from "examples/date-picker/default-value";
import datePickerDefaultValueCode from "examples/date-picker/default-value?raw";
import { DatePickerDefaultViewExample } from "examples/date-picker/default-view";
import datePickerDefaultViewCode from "examples/date-picker/default-view?raw";
import { DatePickerRangeExample } from "examples/date-picker/range";
import datePickerRangeCode from "examples/date-picker/range?raw";
import { DatePickerMultipleExample } from "examples/date-picker/multiple";
import datePickerMultipleCode from "examples/date-picker/multiple?raw";
import { DatePickerMultipleMonthsExample } from "examples/date-picker/multiple-months";
import datePickerMultipleMonthsCode from "examples/date-picker/multiple-months?raw";
import { DatePickerPresetsExample } from "examples/date-picker/presets";
import datePickerPresetsCode from "examples/date-picker/presets?raw";
import { DatePickerMinAndMaxExample } from "examples/date-picker/min-and-max";
import datePickerMinAndMaxCode from "examples/date-picker/min-and-max?raw";
import { DatePickerDisabledExample } from "examples/date-picker/disabled";
import datePickerDisabledCode from "examples/date-picker/disabled?raw";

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
        Default Value
      </Heading>
      <Text className="mb-2">
        Use the <Code>defaultValue</Code> prop with <Code>parseDate</Code> to
        set the initial date value.
      </Text>
      <PagePreviewCodeTabs
        preview={<DatePickerDefaultValueExample />}
        code={datePickerDefaultValueCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Default View
      </Heading>
      <Text className="mb-2">
        Use the <Code>defaultView</Code> prop to set which view (day, month, or
        year) the calendar opens to initially.
      </Text>
      <PagePreviewCodeTabs
        preview={<DatePickerDefaultViewExample />}
        code={datePickerDefaultViewCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Range
      </Heading>
      <Text className="mb-2">
        Use the <Code>selectionMode=&quot;range&quot;</Code> prop to allow user
        to pick dates range.
      </Text>
      <PagePreviewCodeTabs
        preview={<DatePickerRangeExample />}
        code={datePickerRangeCode}
      />
      <Heading level={2} className="mt-10 mb-2">
        Multiple
      </Heading>
      <Text className="mb-2">
        Use the <Code>selectionMode="multiple"</Code> prop to allow selecting
        multiple dates. This example also shows how to display selected dates as
        removable tags.
      </Text>
      <PagePreviewCodeTabs
        preview={<DatePickerMultipleExample />}
        code={datePickerMultipleCode}
      />
      <Heading level={2} className="mt-10 mb-2">
        Multiple Months
      </Heading>
      <Text className="mb-2">
        Use the <Code>numOfMonths</Code> prop to to display multiple months side
        by side.
      </Text>
      <PagePreviewCodeTabs
        preview={<DatePickerMultipleMonthsExample />}
        code={datePickerMultipleMonthsCode}
      />
      <Heading level={2} className="mt-10 mb-2">
        Presets
      </Heading>
      <Text className="mb-2">
        Use the <Code>DatePickerPresetTrigger</Code> component to add
        quick-select preset options like "Last 7 days" or "This month".
      </Text>
      <PagePreviewCodeTabs
        preview={<DatePickerPresetsExample />}
        code={datePickerPresetsCode}
      />
      <Heading level={2} className="mt-10 mb-2">
        Min and Max
      </Heading>
      <Text className="mb-2">
        Use the <Code>min</Code> and <Code>max</Code> props with{" "}
        <Code>parseDate</Code> to restrict the selectable date range. Dates
        outside this range will be disabled.
      </Text>
      <PagePreviewCodeTabs
        preview={<DatePickerMinAndMaxExample />}
        code={datePickerMinAndMaxCode}
      />
      <Heading level={2} className="mt-10 mb-2">
        Disabled
      </Heading>
      <Text className="mb-2">
        Use the <Code>disabled</Code> prop to disable the date picker.
      </Text>
      <PagePreviewCodeTabs
        preview={<DatePickerDisabledExample />}
        code={datePickerDisabledCode}
      />
    </>
  );
}
