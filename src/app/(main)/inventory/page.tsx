import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { RefreshCw } from 'lucide-react';

const inventory = [
  {
    product: 'Textile Machinery Parts',
    sku: 'TMP-001',
    stock: 1200,
    status: 'In Stock',
    supplier: 'Coimbatore Machinaries',
  },
  {
    product: 'Leather Office Bags',
    sku: 'LOB-056',
    stock: 45,
    status: 'Low Stock',
    supplier: 'Vellore Leather Goods',
  },
  {
    product: 'Steel Rods (TMT)',
    sku: 'SRT-300',
    stock: 0,
    status: 'Out of Stock',
    supplier: 'Salem Steel Corp.',
  },
  {
    product: 'Cloud ERP Software',
    sku: 'CES-2024',
    stock: Infinity,
    status: 'In Stock',
    supplier: 'Chennai SaaS Inc.',
  },
  {
    product: 'Turmeric Powder (1kg)',
    sku: 'TP-SML',
    stock: 550,
    status: 'In Stock',
    supplier: 'Erode Spice Traders',
  },
];

const getStatusVariant = (status: string) => {
    switch (status) {
      case 'In Stock':
        return 'default';
      case 'Low Stock':
        return 'secondary';
      case 'Out of Stock':
        return 'destructive';
      default:
        return 'outline';
    }
  };

export default function InventoryPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Inventory"
        description="Monitor real-time stock levels and dispatch statuses."
      >
        <Button variant="outline">
          <RefreshCw className="mr-2 h-4 w-4" />
          Sync with ERP
        </Button>
      </PageHeader>
      <Card>
        <CardHeader>
          <CardTitle>Current Stock</CardTitle>
          <CardDescription>
            An overview of product inventory across your Tamil Nadu suppliers.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product</TableHead>
                <TableHead>SKU</TableHead>
                <TableHead>Stock Level</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Supplier</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {inventory.map((item) => (
                <TableRow key={item.sku}>
                  <TableCell className="font-medium">{item.product}</TableCell>
                  <TableCell>{item.sku}</TableCell>
                  <TableCell>{item.stock === Infinity ? 'Unlimited' : item.stock.toLocaleString()}</TableCell>
                  <TableCell>
                    <Badge variant={getStatusVariant(item.status) as any}>
                      {item.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{item.supplier}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
