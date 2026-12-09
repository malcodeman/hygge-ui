import { DatePicker } from "hygge-ui/date-picker";

export function DatePickerPresetsExample() {
  return (
    <DatePicker
      presets={[
        {
          value: "last7Days",
          label: "Last 7 days",
        },
        {
          value: "last30Days",
          label: "Last 30 days",
        },
        {
          value: "thisMonth",
          label: "This month",
        },
        {
          value: "lastMonth",
          label: "Last month",
        },
      ]}
      selectionMode="range"
    />
  );
}
