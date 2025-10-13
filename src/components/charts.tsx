'use client';

import { Bar, BarChart, Line, LineChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart"
import { mockEarnings } from '@/lib/mock-data';

const chartConfig = {
  thisWeek: {
    label: "This Week",
    color: "hsl(var(--chart-1))",
  },
  lastWeek: {
    label: "Last Week",
    color: "hsl(var(--chart-2))",
  },
} satisfies import("./ui/chart").ChartConfig;

export function EarningsChart() {
    const data = mockEarnings.labels.map((label, i) => ({
        day: label,
        thisWeek: mockEarnings.datasets[0].data[i],
        lastWeek: mockEarnings.datasets[1].data[i],
    }));

  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
        <LineChart data={data}>
            <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={8} />
            <YAxis
             tickLine={false}
             axisLine={false}
             tickMargin={8}
             tickFormatter={(value) => `$${value}`} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
            <Line type="monotone" dataKey="thisWeek" stroke="var(--color-thisWeek)" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="lastWeek" stroke="var(--color-lastWeek)" strokeWidth={2} dot={false} strokeDasharray="3 4" />
        </LineChart>
    </ChartContainer>
  );
}
