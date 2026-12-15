import { useState } from "react";
import { Portal } from "@ark-ui/react/portal";
import { Button } from "hygge-ui/button";
import { Checkbox } from "hygge-ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableColumnHeader,
  TableHeader,
  TableRow,
} from "hygge-ui/table";

const products = [
  { id: 1, name: "Laptop", category: "Electronics", price: 999.99 },
  { id: 2, name: "Coffee Maker", category: "Home Appliances", price: 49.99 },
  { id: 3, name: "Desk Chair", category: "Furniture", price: 150.0 },
  { id: 4, name: "Smartphone", category: "Electronics", price: 799.99 },
  { id: 5, name: "Headphones", category: "Accessories", price: 199.99 },
];

export function TableActionBarExample() {
  const [selection, setSelection] = useState<string[]>([]);

  const hasSelection = selection.length > 0;
  const indeterminate = hasSelection && selection.length < products.length;

  return (
    <>
      <Table>
        <TableHeader>
          <TableRow>
            <TableColumnHeader className="w-6">
              <Checkbox
                size="sm"
                aria-label="Select all rows"
                checked={indeterminate ? "indeterminate" : hasSelection}
                onCheckedChange={(details) => {
                  setSelection(
                    details.checked
                      ? products.map((product) => product.name)
                      : [],
                  );
                }}
              />
            </TableColumnHeader>
            <TableColumnHeader>Product</TableColumnHeader>
            <TableColumnHeader>Category</TableColumnHeader>
            <TableColumnHeader>Price</TableColumnHeader>
          </TableRow>
        </TableHeader>
        <TableBody>
          {products.map((product) => (
            <TableRow
              key={product.name}
              data-selected={selection.includes(product.name) ? "" : undefined}
            >
              <TableCell>
                <Checkbox
                  size="sm"
                  aria-label="Select row"
                  checked={selection.includes(product.name)}
                  onCheckedChange={(details) => {
                    setSelection((prev) =>
                      details.checked
                        ? [...prev, product.name]
                        : prev.filter((name) => name !== product.name),
                    );
                  }}
                />
              </TableCell>
              <TableCell>{product.name}</TableCell>
              <TableCell>{product.category}</TableCell>
              <TableCell>${product.price}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {hasSelection ? (
        <Portal>
          <div className="bg-bg-default border-border-subtle animate-fade-in fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-lg border p-2 shadow-lg">
            <span className="border-border-default text-fg-default rounded-sm border border-dashed px-2 py-1 text-sm">
              {selection.length} selected
            </span>
            <div className="bg-border-subtle mx-1 h-5 w-px" />
            <Button variant="outline" size="sm">
              Delete <Kbd>⌫</Kbd>
            </Button>
            <Button variant="outline" size="sm">
              Share <Kbd>T</Kbd>
            </Button>
          </div>
        </Portal>
      ) : null}
    </>
  );
}

function Kbd(props: { children: React.ReactNode }) {
  return (
    <kbd className="border-border-default text-fg-muted rounded-sm border px-1 font-sans text-xs">
      {props.children}
    </kbd>
  );
}
