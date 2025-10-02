'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';
import { CardDescription } from '@/components/ui/card';

const chartData = [
  { month: 'January', spend: 1860 },
  { month: 'February', spend: 3050 },
  { month: 'March', spend: 2370 },
  { month: 'April', spend: 730 },
  { month: 'May', spend: 2090 },
  { month: 'June', spend: 2140 },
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
            tickFormatter={(value) => `$${Number(value) / 1000}k`}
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
