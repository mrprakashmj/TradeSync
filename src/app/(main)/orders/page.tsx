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
import { PlusCircle } from 'lucide-react';

const orders = [
  {
    id: 'ORD001',
    supplier: 'Kovai Electronics',
    date: '2023-10-26',
    amount: '₹250,000.00',
    status: 'Fulfilled',
  },
  {
    id: 'ORD002',
    supplier: 'Vellore Leather Goods',
    date: '2023-10-25',
    amount: '₹150,075.00',
    status: 'Processing',
  },
  {
    id: 'ORD003',
    supplier: 'Madurai Metals',
    date: '2023-10-24',
    amount: '₹35,000.00',
    status: 'Shipped',
  },
  {
    id: 'ORD004',
    supplier: 'Chennai SaaS Inc.',
    date: '2023-10-23',
    amount: '₹750,000.00',
    status: 'Fulfilled',
  },
  {
    id: 'ORD005',
    supplier: 'Erode Foods',
    date: '2023-10-22',
    amount: '₹95,050.00',
    status: 'Pending',
  },
];

const getStatusVariant = (status: string) => {
  switch (status) {
    case 'Fulfilled':
      return 'default';
    case 'Processing':
      return 'secondary';
    case 'Shipped':
      return 'outline';
    case 'Pending':
      return 'destructive';
    default:
      return 'default';
  }
};

export default function OrdersPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Bulk Orders"
        description="Manage your large-scale purchase orders."
      >
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Create New Order
        </Button>
      </PageHeader>
      <Card>
        <CardHeader>
          <CardTitle>Recent Orders</CardTitle>
          <CardDescription>A list of your recent bulk orders from Tamil Nadu suppliers.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order ID</TableHead>
                <TableHead>Supplier</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">{order.id}</TableCell>
                  <TableCell>{order.supplier}</TableCell>
                  <TableCell>{order.date}</TableCell>
                  <TableCell>{order.amount}</TableCell>
                  <TableCell>
                    <Badge variant={getStatusVariant(order.status) as any}>
                      {order.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
