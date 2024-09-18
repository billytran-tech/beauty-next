'use client';

import * as React from 'react';
import { addDays, format } from 'date-fns';
import { Calendar as CalendarIcon, Plus, X } from 'lucide-react';
import { DateRange } from 'react-day-picker';

import { cn } from '@/lib/utils';
import { Button } from '@/components/button';
import { Calendar } from '@/components/calendar';
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from '@/components/dialog';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/popover';

export function BlockedDatesPicker() {
	const [ranges, setRanges] = React.useState<DateRange[]>([]);
	const [currentRange, setCurrentRange] = React.useState<
		DateRange | undefined
	>();

	const addRange = () => {
		if (currentRange?.from && currentRange?.to) {
			setRanges([...ranges, currentRange]);
			setCurrentRange(undefined);
		}
	};

	const deleteRange = (index: number) => {
		setRanges(ranges.filter((_, i) => i !== index));
	};

	return (
		<div className='grid gap-2'>
			{ranges.map((range, index) => (
				<div key={index} className='flex items-center justify-between'>
					<span>
						{format(range.from!, 'LLL dd, y')} -{' '}
						{format(range.to!, 'LLL dd, y')}
					</span>
					<Button
						variant='ghost'
						size='icon'
						onClick={() => deleteRange(index)}
					>
						<X className='h-4 w-4' />
					</Button>
				</div>
			))}
			<Popover>
				<PopoverTrigger asChild>
					<Button variant='outline' className='w-full justify-start'>
						<Plus className='mr-2 h-4 w-4' />
						{currentRange?.from ? (
							currentRange.to ? (
								<>
									{format(currentRange.from, 'LLL dd, y')} -{' '}
									{format(currentRange.to, 'LLL dd, y')}
								</>
							) : (
								format(currentRange.from, 'LLL dd, y')
							)
						) : (
							<span>Add new date range</span>
						)}
					</Button>
				</PopoverTrigger>
				<PopoverContent className='w-auto p-0 bg-white' align='start'>
					<Calendar
						// initialFocus
						mode='range'
						defaultMonth={currentRange?.from}
						selected={currentRange}
						onSelect={setCurrentRange}
						numberOfMonths={2}
					/>
				</PopoverContent>
			</Popover>
			<Button
				onClick={addRange}
				disabled={!currentRange?.from || !currentRange?.to}
			>
				Add Range
			</Button>
		</div>
	);
}
