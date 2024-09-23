'use client';

import * as React from 'react';
import { addDays, addMinutes, format, isSameDay } from 'date-fns'; // Add addMinutes to the imports
import { Calendar as CalendarIcon, Loader2, Plus, X } from 'lucide-react';
import { DateRange } from 'react-day-picker';
import { BlockedDate } from '../types';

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
import { updateMerchantAvailability } from '@/app/actions';
import { toast } from 'sonner';

interface TimeRange {
	start_time: string;
	end_time: string;
}

interface DaySchedule {
	is_available: boolean;
	operating_hours: TimeRange;
	blocked_hours: TimeRange[];
}

type ScheduleData = Record<string, DaySchedule>;

export function BlockedDatesPicker({
	cancel_component,
	schedule,
	blocked_dates,
}: {
	cancel_component: React.ReactElement;
	schedule: ScheduleData;
	blocked_dates: BlockedDate[];
}) {
	const [ranges, setRanges] = React.useState<DateRange[]>(
		blocked_dates.map((date) => ({
			from: new Date(date.start),
			to: new Date(date.end),
		}))
	);
	const [currentRange, setCurrentRange] = React.useState<
		DateRange | undefined
	>();

	const [isSubmitting, setIsSubmitting] = React.useState(false);

	const addRange = () => {
		if (currentRange?.from && currentRange?.to) {
			let adjustedRange = currentRange;
			if (isSameDay(currentRange.from, currentRange.to)) {
				adjustedRange = {
					from: currentRange.from,
					to: addMinutes(currentRange.from, 1439), // 23 hours and 59 minutes
				};
			}
			setRanges([...ranges, adjustedRange]);
			setCurrentRange(undefined);
		}
	};

	const deleteRange = (index: number) => {
		setRanges(ranges.filter((_, i) => i !== index));
	};

	const handleSubmit = async () => {
		setIsSubmitting(true);
		const toastId = toast('Blocked Dates');
		console.log('Selected Ranges:', JSON.stringify(ranges));
		const payload = {
			daily_schedule: schedule,
			blocked_dates: ranges.map((range) => ({
				start: range.from,
				end: range.to,
			})),
		};
		const result = await updateMerchantAvailability(payload);
		if (result.error) {
			toast.error(`Error: ${result.status}`, {
				id: toastId,
				description: JSON.stringify(result.message),
			});
			setIsSubmitting(false);
		} else {
			toast.success('Profile Updated Successfully', {
				id: toastId,
			});
			setIsSubmitting(false);
		}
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

			<div className='flex w-full justify-around'>
				{/* <Button variant='outline' type='submit'>
							Close
						</Button> */}
				{cancel_component}
				<Button
					className=''
					disabled={isSubmitting}
					type='submit'
					onClick={handleSubmit}
				>
					{isSubmitting ? (
						<>
							<Loader2 className='mr-2 h-4 w-4 animate-spin' />
							Please wait
						</>
					) : (
						'Update'
					)}
				</Button>
			</div>
		</div>
	);
}
