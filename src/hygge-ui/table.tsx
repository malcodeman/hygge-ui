import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "./cn";

// Table styles its descendants through `:where()` selectors, so native
// elements (<thead>, <tr>, <td>, ...) are styled too, and a className on a
// single cell still wins over the table-level styles.
const tableVariants = cva(
  [
    "w-full text-start",
    "[:where(&)_th]:text-fg-default [:where(&)_th]:text-start [:where(&)_th]:font-medium",
    "[:where(&)_td]:text-start",
    "[:where(&)_tfoot]:font-medium",
    "[:where(&)_tbody_tr[data-selected]_td]:bg-fg-default/8",
  ],
  {
    variants: {
      size: {
        sm: "text-sm [:where(&)_:is(th,td)]:px-2 [:where(&)_:is(th,td)]:py-2",
        md: "text-sm [:where(&)_:is(th,td)]:px-3 [:where(&)_:is(th,td)]:py-3",
        lg: "text-base [:where(&)_:is(th,td)]:px-4 [:where(&)_:is(th,td)]:py-3",
      },
      variant: {
        line: "[:where(&)_:is(th,td)]:border-border-subtle [:where(&)_:is(th,td)]:border-b",
        outline:
          "ring-border-subtle [:where(&)_:is(thead,tfoot)]:bg-fg-default/4 [:where(&)_:is(th,td)]:border-border-subtle ring-1 [:where(&)_:is(th,td)]:border-b [:where(&)_tbody_tr:last-child_td]:border-b-0",
      },
      striped: {
        true: "[:where(&)_tbody_tr:nth-of-type(odd)_td]:bg-fg-default/4",
      },
      showColumnBorder: {
        true: "[:where(&)_:is(th,td):not(:last-child)]:border-border-subtle [:where(&)_:is(th,td):not(:last-child)]:border-e",
      },
      interactive: {
        true: "[:where(&)_tbody_tr:hover_td]:bg-fg-default/8",
      },
      stickyHeader: {
        // Collapsed cell borders scroll away with the body, so the header
        // draws its bottom border as a shadow instead.
        true: "[:where(&)_thead]:bg-bg-default [:where(&)_thead]:sticky [:where(&)_thead]:top-0 [:where(&)_thead]:z-1 [:where(&)_thead_tr]:shadow-[0_1px_0_0_var(--color-border-subtle)]",
      },
    },
    defaultVariants: {
      size: "md",
      variant: "line",
    },
  },
);

type TableProps = React.ComponentPropsWithoutRef<"table"> &
  VariantProps<typeof tableVariants>;

export function Table(props: TableProps) {
  const {
    size,
    variant,
    striped,
    showColumnBorder,
    interactive,
    stickyHeader,
    className,
    ...rest
  } = props;

  return (
    <table
      {...rest}
      className={cn(
        tableVariants({
          size,
          variant,
          striped,
          showColumnBorder,
          interactive,
          stickyHeader,
        }),
        className,
      )}
    />
  );
}

export function TableScrollArea(props: React.ComponentPropsWithoutRef<"div">) {
  const { className, ...rest } = props;

  return <div {...rest} className={cn("w-full overflow-auto", className)} />;
}

const tableCaptionVariants = cva("text-fg-muted py-2 text-xs font-medium", {
  variants: {
    side: {
      top: "caption-top",
      bottom: "caption-bottom",
    },
  },
  defaultVariants: {
    side: "bottom",
  },
});

type TableCaptionProps = React.ComponentPropsWithoutRef<"caption"> &
  VariantProps<typeof tableCaptionVariants>;

export function TableCaption(props: TableCaptionProps) {
  const { side, className, ...rest } = props;

  return (
    <caption
      {...rest}
      className={cn(tableCaptionVariants({ side }), className)}
    />
  );
}

export function TableColumnGroup(
  props: React.ComponentPropsWithoutRef<"colgroup">,
) {
  return <colgroup {...props} />;
}

export function TableColumn(props: React.ComponentPropsWithoutRef<"col">) {
  return <col {...props} />;
}

export function TableHeader(props: React.ComponentPropsWithoutRef<"thead">) {
  return <thead {...props} />;
}

export function TableBody(props: React.ComponentPropsWithoutRef<"tbody">) {
  return <tbody {...props} />;
}

export function TableFooter(props: React.ComponentPropsWithoutRef<"tfoot">) {
  return <tfoot {...props} />;
}

export function TableRow(props: React.ComponentPropsWithoutRef<"tr">) {
  return <tr {...props} />;
}

export function TableColumnHeader(props: React.ComponentPropsWithoutRef<"th">) {
  return <th {...props} />;
}

export function TableCell(props: React.ComponentPropsWithoutRef<"td">) {
  return <td {...props} />;
}
