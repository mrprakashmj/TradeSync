'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';
import { CardDescription } from '@/components/ui/card';

const chartData = [
  { month: 'January', spend: 186000 },
  { month: 'February', spend: 305000 },
  { month: 'March', spend: 237000 },
  { month: 'April', spend: 73000 },
  { month: 'May', spend: 209000 },
  { month: 'June', spend: 214000 },
];

const chartConfig = {
  spend: {
    label: 'Spend',
    color: 'hsl(var(--primary))',
  },
};

export default function SpendChart() {
  return (
    <>
      <CardDescription>Monthly spend over the last 6 months.</CardDescription>
      <ChartContainer config={chartConfig} className="mt-4 h-[300px] w-full">
        <BarChart
          accessibilityLayer
          data={chartData}
          margin={{
            top: 20,
            right: 20,
            bottom: 20,
            left: 20,
          }}
        >
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="month"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
            tickFormatter={(value) => value.slice(0, 3)}
          />
          <YAxis
            tickFormatter={(value) => `₹${Number(value) / 1000}k`}
          />
          <Tooltip
            cursor={false}
            content={<ChartTooltipContent indicator="dot" />}
          />
          <Bar dataKey="spend" fill="var(--color-spend)" radius={4} />
        </BarChart>
      </ChartContainer>
    </>
  );
}
