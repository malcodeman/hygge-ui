import {
  Table,
  TableBody,
  TableCell,
  TableColumnHeader,
  TableHeader,
  TableRow,
  TableScrollArea,
} from "hygge-ui/table";

const products = [
  { id: 1, name: "Laptop", category: "Electronics", price: 999.99 },
  { id: 2, name: "Coffee Maker", category: "Home Appliances", price: 49.99 },
  { id: 3, name: "Desk Chair", category: "Furniture", price: 150.0 },
  { id: 4, name: "Smartphone", category: "Electronics", price: 799.99 },
  { id: 5, name: "Headphones", category: "Accessories", price: 199.99 },
];

export function TableOverflowExample() {
  return (
    <TableScrollArea className="border-border-subtle max-w-xl border">
      <Table size="sm" variant="outline">
        <TableHeader>
          <TableRow>
            <TableColumnHeader className="min-w-100">Product</TableColumnHeader>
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
              <TableCell>{product.name}</TableCell>
              <TableCell>{product.category}</TableCell>
              <TableCell className="text-end">{product.price}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableScrollArea>
  );
}
