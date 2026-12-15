import { useState } from "react";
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

export function TableSelectionExample() {
  const [selection, setSelection] = useState<string[]>([]);

  const indeterminate =
    selection.length > 0 && selection.length < products.length;

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableColumnHeader className="w-6">
            <Checkbox
              size="sm"
              aria-label="Select all rows"
              checked={indeterminate ? "indeterminate" : selection.length > 0}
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
  );
}
