import {
  Table,
  TableBody,
  TableCell,
  TableColumnHeader,
  TableHeader,
  TableRow,
  TableScrollArea,
} from "hygge-ui/table";

// Pins the cell to the start edge and draws a shadow on its end side.
const stickyClassName =
  "bg-bg-default sticky left-0 z-1 after:pointer-events-none after:absolute after:top-0 after:-bottom-px after:left-full after:w-2 after:bg-linear-to-r after:from-fg-default/8 after:to-transparent";

const products = [
  { id: 1, name: "Laptop", category: "Electronics", price: 999.99 },
  { id: 2, name: "Coffee Maker", category: "Home Appliances", price: 49.99 },
  { id: 3, name: "Desk Chair", category: "Furniture", price: 150.0 },
  { id: 4, name: "Smartphone", category: "Electronics", price: 799.99 },
  { id: 5, name: "Headphones", category: "Accessories", price: 199.99 },
];

export function TableStickyColumnExample() {
  return (
    <TableScrollArea className="border-border-subtle max-w-2xl rounded-md border">
      <Table size="sm">
        <TableHeader>
          <TableRow>
            <TableColumnHeader className={`${stickyClassName} min-w-40`}>
              Product
            </TableColumnHeader>
            <TableColumnHeader className="min-w-100">
              Category
            </TableColumnHeader>
            <TableColumnHeader className="min-w-50 text-end">
              Price
            </TableColumnHeader>
          </TableRow>
        </TableHeader>
        <TableBody>
          {products.map((product) => (
            <TableRow key={product.id}>
              <TableCell className={stickyClassName}>{product.name}</TableCell>
              <TableCell>{product.category}</TableCell>
              <TableCell className="text-end">{product.price}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableScrollArea>
  );
}
