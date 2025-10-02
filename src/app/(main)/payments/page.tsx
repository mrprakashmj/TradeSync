import { PageHeader } from '@/components/page-header';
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

const payments = [
  {
    id: 'TRN001',
    orderId: 'ORD001',
    amount: '₹250,000.00',
    currency: 'INR',
    status: 'Released',
    date: '2023-10-28',
  },
  {
    id: 'TRN002',
    orderId: 'ORD002',
    amount: '₹150,075.00',
    currency: 'INR',
    status: 'Escrow Funded',
    date: '2023-10-27',
  },
  {
    id: 'TRN003',
    orderId: 'ORD003',
    amount: '€32,000.00',
    currency: 'EUR',
    status: 'Pending',
    date: '2023-10-26',
  },
  {
    id: 'TRN004',
    orderId: 'ORD004',
    amount: '₹750,000.00',
    currency: 'INR',
    status: 'Released',
    date: '2023-10-25',
  },
  {
    id: 'TRN005',
    orderId: 'ORD005',
    amount: '£78,000.00',
    currency: 'GBP',
    status: 'Milestone 1/2 Paid',
    date: '2023-10-24',
  },
];

const getStatusVariant = (status: string) => {
    switch (status) {
      case 'Released':
        return 'default';
      case 'Escrow Funded':
        return 'secondary';
      case 'Milestone 1/2 Paid':
          return 'outline';
      case 'Pending':
        return 'destructive';
      default:
        return 'default';
    }
  };

export default function PaymentsPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Secure Payments"
        description="Manage transactions, escrow, and payment releases."
      />
      <Card>
        <CardHeader>
          <CardTitle>Transaction History</CardTitle>
          <CardDescription>
            A log of all payments made through the platform.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Transaction ID</TableHead>
                <TableHead>Order ID</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {payments.map((payment) => (
                <TableRow key={payment.id}>
                  <TableCell className="font-medium">{payment.id}</TableCell>
                  <TableCell>{payment.orderId}</TableCell>
                  <TableCell>{`${payment.amount} ${payment.currency}`}</TableCell>
                  <TableCell>
                    <Badge variant={getStatusVariant(payment.status) as any}>
                      {payment.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{payment.date}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
