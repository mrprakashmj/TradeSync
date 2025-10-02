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
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star, StarHalf } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const suppliers = [
  {
    name: 'Global Tech Inc.',
    logo: 'https://picsum.photos/seed/logo1/100/100',
    category: 'Electronics',
    rating: 4.8,
    joined: '2021-01-15',
    verified: true,
  },
  {
    name: 'Innovate Supplies',
    logo: 'https://picsum.photos/seed/logo2/100/100',
    category: 'Office Supplies',
    rating: 4.5,
    joined: '2022-03-20',
    verified: true,
  },
  {
    name: 'Advanced Materials Co.',
    logo: 'https://picsum.photos/seed/logo3/100/100',
    category: 'Industrial',
    rating: 4.9,
    joined: '2020-11-01',
    verified: false,
  },
  {
    name: 'Synergy Solutions',
    logo: 'https://picsum.photos/seed/logo4/100/100',
    category: 'Software',
    rating: 4.2,
    joined: '2023-05-10',
    verified: true,
  },
  {
    name: 'Eco Packaging',
    logo: 'https://picsum.photos/seed/logo5/100/100',
    category: 'Packaging',
    rating: 4.7,
    joined: '2021-08-01',
    verified: false,
  },
];

const Rating = ({ rating }: { rating: number }) => {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
  
    return (
      <div className="flex items-center">
        {[...Array(fullStars)].map((_, i) => (
          <Star key={`full-${i}`} className="w-4 h-4 fill-amber-400 text-amber-400" />
        ))}
        {halfStar && <StarHalf className="w-4 h-4 fill-amber-400 text-amber-400" />}
        {[...Array(emptyStars)].map((_, i) => (
          <Star key={`empty-${i}`} className="w-4 h-4 text-gray-300" />
        ))}
        <span className="ml-2 text-sm text-muted-foreground">{rating.toFixed(1)}</span>
      </div>
    );
  };

export default function SuppliersPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Suppliers"
        description="Browse and manage your network of trusted suppliers."
      />
      <Card>
        <CardHeader>
          <CardTitle>Supplier Network</CardTitle>
          <CardDescription>
            A list of suppliers on the TradeSync platform.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Supplier</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Rating</TableHead>
                <TableHead>Member Since</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {suppliers.map((supplier) => (
                <TableRow key={supplier.name}>
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={supplier.logo} alt={supplier.name} data-ai-hint="company logo" />
                        <AvatarFallback>
                          {supplier.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      {supplier.name}
                    </div>
                  </TableCell>
                  <TableCell>{supplier.category}</TableCell>
                  <TableCell>
                    <Rating rating={supplier.rating} />
                  </TableCell>
                  <TableCell>{supplier.joined}</TableCell>
                  <TableCell>
                    <Badge variant={supplier.verified ? 'default' : 'secondary'}>
                      {supplier.verified ? 'Verified' : 'Unverified'}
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
