import {
  DatePicker as ArkDatePicker,
  useDatePickerContext,
} from "@ark-ui/react/date-picker";
import { Portal } from "@ark-ui/react/portal";
import { createContext, useContext } from "react";
import { LuChevronLeft, LuChevronRight, LuX } from "react-icons/lu";
import { cn } from "./cn";
import { buttonVariants } from "./button";
import { Input } from "./input";

type Variant = "subtle" | "outline";
type Size = "xs" | "sm" | "md" | "lg" | "xl";

const DatePickerStyleContext = createContext<{
  variant: Variant;
  size: Size;
}>({
  variant: "outline",
  size: "md",
});

type DatePickerRootProps = {
  variant?: Variant;
  size?: Size;
} & ArkDatePicker.RootProps;

export function DatePickerRoot(props: DatePickerRootProps) {
  const { variant = "outline", size = "md", className, ...rest } = props;

  return (
    <DatePickerStyleContext.Provider value={{ variant, size }}>
      <ArkDatePicker.Root
        {...rest}
        className={cn("flex flex-col gap-1", className)}
      />
    </DatePickerStyleContext.Provider>
  );
}

export function DatePickerLabel(props: ArkDatePicker.LabelProps) {
  const { className, ...rest } = props;

  return (
    <ArkDatePicker.Label
      {...rest}
      className={cn(
        "text-fg-default text-sm/6 font-semibold data-disabled:opacity-50",
        className,
      )}
    />
  );
}

export function DatePickerControl(props: ArkDatePicker.ControlProps) {
  const { className, ...rest } = props;

  return (
    <ArkDatePicker.Control
      {...rest}
      className={cn("relative flex items-center gap-2", className)}
    />
  );
}

export function DatePickerInput(props: ArkDatePicker.InputProps) {
  const { className, ...rest } = props;
  const { variant, size } = useContext(DatePickerStyleContext);

  return (
    <ArkDatePicker.Input {...rest} asChild>
      <Input
        variant={variant}
        size={size}
        className={cn("last-of-type:pe-16", className)}
      />
    </ArkDatePicker.Input>
  );
}

export function DatePickerIndicatorGroup(
  props: React.ComponentPropsWithoutRef<"div">,
) {
  const { className, ...rest } = props;

  return (
    <div
      {...rest}
      className={cn("absolute inset-e-0 flex gap-1 px-3", className)}
    />
  );
}

export function DatePickerTrigger(props: ArkDatePicker.TriggerProps) {
  const { className, ...rest } = props;

  return (
    <ArkDatePicker.Trigger
      {...rest}
      className={cn(
        "cursor-pointer disabled:cursor-not-allowed disabled:opacity-50",
        !rest.asChild &&
          "text-fg-muted not-disabled:hover:text-fg-default transition-colors",
        className,
      )}
    />
  );
}

export function DatePickerClearTrigger(props: ArkDatePicker.ClearTriggerProps) {
  const { className, children, ...rest } = props;

  return (
    <ArkDatePicker.ClearTrigger
      {...rest}
      className={cn(
        "text-fg-muted not-disabled:hover:text-fg-default cursor-pointer transition-colors disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
    >
      {children ?? <LuX size={16} />}
    </ArkDatePicker.ClearTrigger>
  );
}

export function DatePickerValueText(props: ArkDatePicker.ValueTextProps) {
  const { className, ...rest } = props;
  const { value } = useDatePickerContext();

  return (
    <ArkDatePicker.ValueText
      className={cn(
        value.length === 0 ? "text-fg-default/50" : "text-fg-default",
        className,
      )}
      {...rest}
    />
  );
}

export function DatePickerPresetTrigger(
  props: ArkDatePicker.PresetTriggerProps,
) {
  const { className, ...rest } = props;

  return (
    <ArkDatePicker.PresetTrigger
      {...rest}
      className={cn(
        buttonVariants({ variant: "subtle", size: "sm" }),
        className,
      )}
    />
  );
}

export function DatePickerContent(props: ArkDatePicker.ContentProps) {
  const { className, ...rest } = props;

  return (
    <Portal>
      <ArkDatePicker.Positioner>
        <ArkDatePicker.Content
          {...rest}
          className={cn(
            "bg-bg-default border-border-subtle z-[calc(50+var(--layer-index))] rounded-lg border p-2 shadow-2xs outline-0",
            className,
          )}
        />
      </ArkDatePicker.Positioner>
    </Portal>
  );
}

export function DatePickerView(props: ArkDatePicker.ViewProps) {
  const { className, ...rest } = props;

  return (
    <ArkDatePicker.View
      {...rest}
      className={cn("flex flex-col gap-2", className)}
    />
  );
}

export function DatePickerViewControl(props: ArkDatePicker.ViewControlProps) {
  const { className, ...rest } = props;

  return (
    <ArkDatePicker.ViewControl
      {...rest}
      className={cn("flex items-center justify-between gap-2", className)}
    />
  );
}

export function DatePickerPrevTrigger(props: ArkDatePicker.PrevTriggerProps) {
  const { className, children, ...rest } = props;

  return (
    <ArkDatePicker.PrevTrigger
      {...rest}
      className={cn(buttonVariants({ variant: "ghost" }), className)}
    >
      {children ?? <LuChevronLeft size={16} />}
    </ArkDatePicker.PrevTrigger>
  );
}

export function DatePickerNextTrigger(props: ArkDatePicker.NextTriggerProps) {
  const { className, children, ...rest } = props;

  return (
    <ArkDatePicker.NextTrigger
      {...rest}
      className={cn(buttonVariants({ variant: "ghost" }), className)}
    >
      {children ?? <LuChevronRight size={16} />}
    </ArkDatePicker.NextTrigger>
  );
}

export function DatePickerRangeText(props: ArkDatePicker.RangeTextProps) {
  const { className, ...rest } = props;

  return (
    <ArkDatePicker.RangeText
      {...rest}
      className={cn("text-fg-default text-sm font-semibold", className)}
    />
  );
}

export function DatePickerViewTrigger(props: ArkDatePicker.ViewTriggerProps) {
  const { className, children, ...rest } = props;

  return (
    <ArkDatePicker.ViewTrigger
      {...rest}
      className={cn(buttonVariants({ variant: "ghost" }), className)}
    >
      {children ?? <DatePickerRangeText />}
    </ArkDatePicker.ViewTrigger>
  );
}

export function DatePickerHeader(props: ArkDatePicker.ViewControlProps) {
  return (
    <DatePickerViewControl {...props}>
      <DatePickerPrevTrigger />
      <DatePickerViewTrigger />
      <DatePickerNextTrigger />
    </DatePickerViewControl>
  );
}

export function DatePickerMonthSelect(props: ArkDatePicker.MonthSelectProps) {
  const { className, ...rest } = props;

  return (
    <ArkDatePicker.MonthSelect
      {...rest}
      className={cn(
        "text-fg-default bg-bg-default border-border-default focus-visible:outline-fg-default h-9 cursor-pointer rounded-sm border px-2 text-sm focus-visible:outline-2 focus-visible:-outline-offset-1",
        className,
      )}
    />
  );
}

export function DatePickerYearSelect(props: ArkDatePicker.YearSelectProps) {
  const { className, ...rest } = props;

  return (
    <ArkDatePicker.YearSelect
      {...rest}
      className={cn(
        "text-fg-default bg-bg-default border-border-default focus-visible:outline-fg-default h-9 cursor-pointer rounded-sm border px-2 text-sm focus-visible:outline-2 focus-visible:-outline-offset-1",
        className,
      )}
    />
  );
}

function TableCellTrigger(props: ArkDatePicker.TableCellTriggerProps) {
  const { className, ...rest } = props;

  return (
    <ArkDatePicker.TableCellTrigger
      {...rest}
      className={cn(
        "text-fg-default focus-visible:outline-fg-default inline-flex h-10 min-w-10 cursor-pointer items-center justify-center rounded-sm px-2 text-sm font-semibold whitespace-nowrap transition-colors focus-visible:relative focus-visible:z-10 focus-visible:outline-2 focus-visible:-outline-offset-1",
        "not-data-disabled:not-data-selected:hover:bg-fg-default/8 data-selected:bg-fg-default data-selected:text-bg-default data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className,
      )}
    />
  );
}

type DatePickerDayTableProps = {
  offset?: number;
} & ArkDatePicker.TableProps;

export function DatePickerDayTable(props: DatePickerDayTableProps) {
  const { offset = 0, className, ...rest } = props;
  const datePicker = useDatePickerContext();
  const { weeks, visibleRange } = datePicker.getOffset({ months: offset });

  return (
    <ArkDatePicker.Table
      {...rest}
      className={cn("border-separate border-spacing-1", className)}
    >
      <ArkDatePicker.TableHead>
        <ArkDatePicker.TableRow>
          {datePicker.weekDays.map((weekDay, id) => (
            <ArkDatePicker.TableHeader
              key={id}
              className="text-fg-muted size-10 text-xs uppercase"
            >
              {weekDay.short}
            </ArkDatePicker.TableHeader>
          ))}
        </ArkDatePicker.TableRow>
      </ArkDatePicker.TableHead>
      <ArkDatePicker.TableBody>
        {weeks.map((week, id) => (
          <ArkDatePicker.TableRow key={id}>
            {week.map((day, id) => (
              <ArkDatePicker.TableCell
                key={id}
                value={day}
                visibleRange={visibleRange}
              >
                <TableCellTrigger className="data-in-range:bg-fg-default/8 size-10 data-unavailable:line-through">
                  {day.day}
                </TableCellTrigger>
              </ArkDatePicker.TableCell>
            ))}
          </ArkDatePicker.TableRow>
        ))}
      </ArkDatePicker.TableBody>
    </ArkDatePicker.Table>
  );
}

export function DatePickerMonthTable(props: ArkDatePicker.TableProps) {
  const { className, ...rest } = props;
  const datePicker = useDatePickerContext();

  return (
    <ArkDatePicker.Table
      {...rest}
      className={cn("border-separate border-spacing-1", className)}
    >
      <ArkDatePicker.TableBody>
        {datePicker
          .getMonthsGrid({ columns: 4, format: "short" })
          .map((months, id) => (
            <ArkDatePicker.TableRow key={id}>
              {months.map((month, id) => (
                <ArkDatePicker.TableCell key={id} value={month.value}>
                  <TableCellTrigger className="w-full">
                    {month.label}
                  </TableCellTrigger>
                </ArkDatePicker.TableCell>
              ))}
            </ArkDatePicker.TableRow>
          ))}
      </ArkDatePicker.TableBody>
    </ArkDatePicker.Table>
  );
}

export function DatePickerYearTable(props: ArkDatePicker.TableProps) {
  const { className, ...rest } = props;
  const datePicker = useDatePickerContext();

  return (
    <ArkDatePicker.Table
      {...rest}
      className={cn("border-separate border-spacing-1", className)}
    >
      <ArkDatePicker.TableBody>
        {datePicker.getYearsGrid({ columns: 4 }).map((years, id) => (
          <ArkDatePicker.TableRow key={id}>
            {years.map((year, id) => (
              <ArkDatePicker.TableCell key={id} value={year.value}>
                <TableCellTrigger className="w-full">
                  {year.label}
                </TableCellTrigger>
              </ArkDatePicker.TableCell>
            ))}
          </ArkDatePicker.TableRow>
        ))}
      </ArkDatePicker.TableBody>
    </ArkDatePicker.Table>
  );
}

export function DatePickerContext(props: ArkDatePicker.ContextProps) {
  return <ArkDatePicker.Context {...props} />;
}
