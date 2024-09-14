'use client';

import { TrendingUp } from 'lucide-react';
import { CartesianGrid, Line, LineChart, XAxis } from 'recharts';

import {
	ChartConfig,
	ChartContainer,
	ChartTooltip,
	ChartTooltipContent,
} from '@/components/charts/chart';

export const description = 'A multiple line chart';

const chartData = [
	// { month: 'May', desktop: 186, mobile: 80 },
	{ month: 'June', desktop: 305, mobile: 200 },
	{ month: 'July', desktop: 237, mobile: 120 },
	{ month: 'August', desktop: 73, mobile: 190 },
	{ month: 'September', desktop: 209, mobile: 130 },
	{ month: 'October', desktop: 214, mobile: 140 },
];

const chartConfig = {
	desktop: {
		label: 'Desktop',
		color: '#00bfcc',
	},
	mobile: {
		label: 'Mobile',
		color: '#f73aff',
	},
} satisfies ChartConfig;

export function MultipleLineChart() {
	return (
		<ChartContainer config={chartConfig}>
			<LineChart
				accessibilityLayer
				data={chartData}
				margin={{
					left: 12,
					right: 12,
				}}
			>
				<CartesianGrid vertical={false} />
				{/* <XAxis
					dataKey='month'
					tickLine={false}
					axisLine={false}
					tickMargin={8}
					tickFormatter={(value) => value.slice(0, 3)}
				/> */}
				{/* <ChartTooltip cursor={false} content={<ChartTooltipContent />} /> */}
				<Line
					dataKey='desktop'
					type='monotone'
					stroke='var(--color-desktop)'
					strokeWidth={2}
					dot={false}
				/>
				<Line
					dataKey='mobile'
					type='monotone'
					stroke='var(--color-mobile)'
					strokeWidth={2}
					dot={false}
				/>
			</LineChart>
		</ChartContainer>
	);
}
