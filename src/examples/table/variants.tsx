import {
  Table,
  TableBody,
  TableCell,
  TableColumnHeader,
  TableHeader,
  TableRow,
} from "hygge-ui/table";

const variants = ["line", "outline"] as const;

const products = [
  { id: 1, name: "Laptop", category: "Electronics", price: 999.99 },
  { id: 2, name: "Coffee Maker", category: "Home Appliances", price: 49.99 },
  { id: 3, name: "Desk Chair", category: "Furniture", price: 150.0 },
  { id: 4, name: "Smartphone", category: "Electronics", price: 799.99 },
  { id: 5, name: "Headphones", category: "Accessories", price: 199.99 },
];

export function TableVariantsExample() {
  return (
    <div className="flex flex-col gap-10">
      {variants.map((variant) => (
        <Table key={variant} size="sm" variant={variant}>
          <TableHeader>
            <TableRow>
              <TableColumnHeader>Product</TableColumnHeader>
              <TableColumnHeader>Category</TableColumnHeader>
              <TableColumnHeader className="text-end">Price</TableColumnHeader>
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
      ))}
    </div>
  );
}
