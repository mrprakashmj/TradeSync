
'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { Calendar as CalendarIcon, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { useToast } from '@/hooks/use-toast';
import {
  setDocumentNonBlocking,
  useFirestore,
  useUser,
} from '@/firebase';
import { collection, doc } from 'firebase/firestore';
import React from 'react';

const formSchema = z.object({
  supplierId: z.string().min(1, { message: 'Please select a supplier.' }),
  orderDate: z.date({
    required_error: 'An order date is required.',
  }),
  amount: z.coerce
    .number()
    .min(1, { message: 'Amount must be greater than 0.' }),
});

const suppliersData = [
    { id: 'kovai-electronics', name: 'Kovai Electronics' },
    { id: 'vellore-leather', name: 'Vellore Leather Goods' },
    { id: 'madurai-metals', name: 'Madurai Metals' },
    { id: 'chennai-saas', name: 'Chennai SaaS Inc.' },
    { id: 'erode-foods', name: 'Erode Foods' },
];

interface CreateOrderFormProps {
  onSuccess: () => void;
}

export function CreateOrderForm({ onSuccess }: CreateOrderFormProps) {
  const { toast } = useToast();
  const firestore = useFirestore();
  const { user } = useUser();
  const [isLoading, setIsLoading] = React.useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      amount: 0,
      orderDate: new Date(),
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!user) {
      toast({
        title: 'Authentication Error',
        description: 'You must be logged in to create an order.',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);

    try {
        const selectedSupplier = suppliersData.find(s => s.id === values.supplierId);
        const orderId = doc(collection(firestore, 'id')).id;
    
        const newOrderData = {
          id: orderId,
          buyerId: user.uid,
          supplierId: values.supplierId,
          supplierName: selectedSupplier?.name || 'Unknown Supplier',
          orderDate: values.orderDate.toISOString(),
          totalAmount: values.amount,
          status: 'Pending',
          items: [], // Assuming items are not added in this form
        };
    
        // Write to buyer's subcollection
        const buyerOrderRef = doc(firestore, 'buyers', user.uid, 'orders', orderId);
        const buyerWritePromise = setDocumentNonBlocking(buyerOrderRef, newOrderData, {merge: true});
    
        // Write to supplier's subcollection
        const supplierOrderRef = doc(firestore, 'suppliers', values.supplierId, 'orders', orderId);
        const supplierWritePromise = setDocumentNonBlocking(supplierOrderRef, newOrderData, {merge: true});

        await Promise.all([buyerWritePromise, supplierWritePromise]);
    
        toast({
          title: 'Order Created',
          description: 'Your new order has been successfully created.',
        });
        onSuccess();
    } catch (error) {
        // The `setDocumentNonBlocking` function emits the contextual error.
        // We only need to handle the UI state here.
        toast({
            title: 'Error',
            description: 'Failed to create order. Please check permissions.',
            variant: 'destructive',
        });
    } finally {
        setIsLoading(false);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="supplierId"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Supplier</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a supplier" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {suppliersData.map((supplier) => (
                    <SelectItem key={supplier.id} value={supplier.id}>
                      {supplier.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="orderDate"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Order Date</FormLabel>
              <Popover>
                <PopoverTrigger asChild>
                  <FormControl>
                    <Button
                      variant={'outline'}
                      className={cn(
                        'w-full pl-3 text-left font-normal',
                        !field.value && 'text-muted-foreground'
                      )}
                    >
                      {field.value ? (
                        format(field.value, 'PPP')
                      ) : (
                        <span>Pick a date</span>
                      )}
                      <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                    </Button>
                  </FormControl>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={field.value}
                    onSelect={field.onChange}
                    disabled={(date) =>
                      date > new Date() || date < new Date('1900-01-01')
                    }
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="amount"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Amount (₹)</FormLabel>
              <FormControl>
                <Input type="number" placeholder="250000" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Create Order
        </Button>
      </form>
    </Form>
  );
}
