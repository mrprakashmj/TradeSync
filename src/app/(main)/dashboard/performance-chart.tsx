'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';
import { CardDescription } from '@/components/ui/card';

const chartData = [
    { name: 'Supplier A', rating: 4.8, orders: 120 },
    { name: 'Supplier B', rating: 4.5, orders: 98 },
    { name: 'Supplier C', rating: 4.9, orders: 75 },
    { name: 'Supplier D', rating: 4.2, orders: 150 },
    { name: 'Supplier E', rating: 4.7, orders: 88 },
];


const chartConfig = {
  rating: {
    label: 'Rating',
    color: 'hsl(var(--accent))',
  },
};

export default function PerformanceChart() {
  return (
    <>
      <CardDescription>Average rating for top 5 suppliers.</CardDescription>
      <ChartContainer config={chartConfig} className="mt-4 h-[300px] w-full">
        <BarChart 
            accessibilityLayer
            data={chartData}
            layout="vertical"
            margin={{ left: 10 }}
        >
          <CartesianGrid horizontal={false} />
          <YAxis
            dataKey="name"
            type="category"
            tickLine={false}
            axisLine={false}
            tickMargin={10}
            width={80}
          />
          <XAxis dataKey="rating" type="number" hide />
          <Tooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
          <Bar dataKey="rating" fill="var(--color-rating)" radius={5} />
        </BarChart>
      </ChartContainer>
    </>
  );
}
