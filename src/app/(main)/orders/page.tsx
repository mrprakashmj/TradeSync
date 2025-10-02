
'use client';

import React from 'react';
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

// Static data as a placeholder
const staticOrders = [
  {
    id: 'ORD001',
    supplierName: 'Kovai Electronics',
    orderDate: '2023-10-28',
    totalAmount: 250000,
    status: 'Fulfilled',
  },
  {
    id: 'ORD002',
    supplierName: 'Vellore Leather Goods',
    orderDate: '2023-11-15',
    totalAmount: 150075,
    status: 'Shipped',
  },
  {
    id: 'ORD003',
    supplierName: 'Madurai Metals',
    orderDate: '2023-11-20',
    totalAmount: 320000,
    status: 'Processing',
  },
    {
    id: 'ORD004',
    supplierName: 'Chennai SaaS Inc.',
    orderDate: '2023-12-01',
    totalAmount: 75000,
    status: 'Pending',
  },
];


type Order = {
  id: string;
  supplierName: string;
  orderDate: string;
  totalAmount: number;
  status: 'Pending' | 'Processing' | 'Shipped' | 'Fulfilled' | 'Cancelled';
};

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
  const [isDialogOpen, setDialogOpen] = React.useState(false);

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Bulk Orders"
        description="Manage your large-scale purchase orders."
      >
        <Dialog open={isDialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              Create New Order
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Feature Not Implemented</DialogTitle>
              <DialogDescription>
                Creating new orders is not currently supported in this application.
              </DialogDescription>
            </DialogHeader>
            <div className="py-4">
                <p className="text-center text-muted-foreground">
                    This feature to create orders and store them in Firebase has been disabled.
                </p>
            </div>
          </DialogContent>
        </Dialog>
      </PageHeader>
      <Card>
        <CardHeader>
          <CardTitle>Recent Orders</CardTitle>
          <CardDescription>
            A list of your recent bulk orders from Tamil Nadu suppliers. (Sample Data)
          </CardDescription>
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
                {staticOrders && staticOrders.length > 0 ? (
                  staticOrders.map((order: Order) => (
                    <TableRow key={order.id}>
                      <TableCell className="font-medium">{order.id.substring(0,6).toUpperCase()}</TableCell>
                      <TableCell>{order.supplierName}</TableCell>
                      <TableCell>
                        {new Date(order.orderDate).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        {new Intl.NumberFormat('en-IN', {
                          style: 'currency',
                          currency: 'INR',
                        }).format(order.totalAmount)}
                      </TableCell>
                      <TableCell>
                        <Badge variant={getStatusVariant(order.status) as any}>
                          {order.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center h-24">
                      No orders found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
        </CardContent>
      </Card>
    </div>
  );
}
