'use client';
import React, { ReactElement, useState } from 'react';
import { Button } from '@/components/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/card';
import { Input } from '@/components/input';
import { Label } from '@/components/label';
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/select';
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from './operating-hours-accordion';

import {
	Command,
	CommandEmpty,
	CommandGroup,
	CommandInput,
	CommandItem,
	CommandList,
} from '@/components/command';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/popover';

import {
	Check,
	ChevronDownIcon,
	ChevronsUpDown,
	Loader2,
	Trash2,
} from 'lucide-react';
import { Switch } from '@/components/switch';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { updateMerchantAvailability } from '@/app/actions';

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

type ErrorState = Record<string, string>;

export function OperatingHours({
	schedule,
	cancel_component,
	blocked_dates,
}: {
	schedule: ScheduleData;
	blocked_dates: string[];
	cancel_component: ReactElement;
}) {
	const [scheduleData, setScheduleData] = useState<ScheduleData>(schedule);
	const [timezone, setTimezone] = useState<string>('+00:00');
	const [errors, setErrors] = useState<ErrorState>({});

	const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

	const updateAvailability = (day: string, isAvailable: boolean) => {
		setScheduleData((prevData) => ({
			...prevData,
			[day]: { ...prevData[day], is_available: isAvailable },
		}));
	};

	const updateOperatingHours = (
		day: string,
		field: keyof TimeRange,
		value: string
	) => {
		setScheduleData((prevData) => {
			const newData = {
				...prevData,
				[day]: {
					...prevData[day],
					operating_hours: {
						...prevData[day].operating_hours,
						[field]: `${value}:00${timezone}`,
					},
				},
			};

			validateOperatingHours(day, newData[day].operating_hours);

			return newData;
		});
	};

	const updateBlockedPeriod = (
		day: string,
		index: number,
		field: keyof TimeRange,
		value: string
	) => {
		setScheduleData((prevData) => {
			const newData = {
				...prevData,
				[day]: {
					...prevData[day],
					blocked_hours: prevData[day].blocked_hours.map((period, i) =>
						i === index
							? { ...period, [field]: `${value}:00${timezone}` }
							: period
					),
				},
			};

			validateBlockedPeriod(
				day,
				index,
				newData[day].operating_hours,
				newData[day].blocked_hours[index]
			);

			return newData;
		});
	};

	const addBlockedPeriod = (day: string) => {
		setScheduleData((prevData) => ({
			...prevData,
			[day]: {
				...prevData[day],
				blocked_hours: [
					...prevData[day].blocked_hours,
					{ start_time: '', end_time: '' },
				],
			},
		}));
	};

	const removeBlockedPeriod = (day: string, index: number) => {
		setScheduleData((prevData) => ({
			...prevData,
			[day]: {
				...prevData[day],
				blocked_hours: prevData[day].blocked_hours.filter(
					(_, i) => i !== index
				),
			},
		}));
		setErrors((prevErrors) => {
			const newErrors = { ...prevErrors };
			delete newErrors[`${day}-blocked-${index}`];
			return newErrors;
		});
	};

	const updateTimezone = (newTimezone: string) => {
		setTimezone(newTimezone);
		setScheduleData((prevData) => {
			const updatedData = { ...prevData };
			Object.keys(updatedData).forEach((day) => {
				updatedData[day].operating_hours.start_time = updatedData[
					day
				].operating_hours.start_time.replace(/[+-]\d{2}:\d{2}$/, newTimezone);
				updatedData[day].operating_hours.end_time = updatedData[
					day
				].operating_hours.end_time.replace(/[+-]\d{2}:\d{2}$/, newTimezone);
				updatedData[day].blocked_hours = updatedData[day].blocked_hours.map(
					(period) => ({
						start_time: period.start_time.replace(
							/[+-]\d{2}:\d{2}$/,
							newTimezone
						),
						end_time: period.end_time.replace(/[+-]\d{2}:\d{2}$/, newTimezone),
					})
				);
			});
			return updatedData;
		});
	};

	const validateOperatingHours = (day: string, hours: TimeRange) => {
		const start = new Date(`2000-01-01T${hours.start_time}`);
		const end = new Date(`2000-01-01T${hours.end_time}`);
		if (end <= start) {
			setErrors((prev) => ({
				...prev,
				[day]: 'Closing time must be after opening time',
			}));
		} else {
			setErrors((prev) => {
				const newErrors = { ...prev };
				delete newErrors[day];
				return newErrors;
			});
		}
	};

	const validateBlockedPeriod = (
		day: string,
		index: number,
		operatingHours: TimeRange,
		blockedHours: TimeRange
	) => {
		const operatingStart = new Date(`2000-01-01T${operatingHours.start_time}`);
		const operatingEnd = new Date(`2000-01-01T${operatingHours.end_time}`);
		const blockedStart = new Date(`2000-01-01T${blockedHours.start_time}`);
		const blockedEnd = new Date(`2000-01-01T${blockedHours.end_time}`);

		if (
			blockedStart < operatingStart ||
			blockedEnd > operatingEnd ||
			blockedEnd <= blockedStart
		) {
			setErrors((prev) => ({
				...prev,
				[`${day}-blocked-${index}`]:
					'Blocked time must be within operating hours and end after start',
			}));
		} else {
			setErrors((prev) => {
				const newErrors = { ...prev };
				delete newErrors[`${day}-blocked-${index}`];
				return newErrors;
			});
		}
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		if (Object.values(errors).some((error) => error !== '')) {
			console.error('Form has errors. Please correct them before submitting.');
			return;
		}
		const payload = {
			daily_schedule: scheduleData,
			blocked_dates: blocked_dates,
		};
		// console.log(payload);
		setIsSubmitting(true);
		const toastId = toast('Suav');
		toast.loading('Updating Availability...', { id: toastId });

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
	// console.log(scheduleData, 'SCHEDULE_DATA');
	// Object.entries(scheduleData).map(([day, day_schedule]) =>
	// 	console.log(day_schedule.operating_hours, 'DAY_SCHEDULE')
	// );
	const [open, setOpen] = React.useState(false);
	const [value, setValue] = React.useState('');

	return (
		<Card className='w-full max-w-2xl mx-auto border-none shadow-none'>
			<CardContent>
				<form onSubmit={handleSubmit} className='space-y-4'>
					<div className='mb-4'>
						<Label htmlFor='timezone'>Timezone</Label>
						{/* <Popover open={open} onOpenChange={setOpen}>
							<PopoverTrigger asChild>
								<Button
									variant='outline'
									role='combobox'
									aria-expanded={open}
									className='w-[200px] justify-between'
								>
									{value
										? frameworks.find((framework) => framework.value === value)
												?.label
										: 'Select framework...'}
									<ChevronsUpDown className='ml-2 h-4 w-4 shrink-0 opacity-50' />
								</Button>
							</PopoverTrigger>
							<PopoverContent className='w-[200px] p-0'>
								<Command>
									<CommandInput placeholder='Search framework...' />
									<CommandList>
										<CommandEmpty>No framework found.</CommandEmpty>
										<CommandGroup>
											{frameworks.map((framework) => (
												<CommandItem
													key={framework.value}
													value={framework.value}
													onSelect={(currentValue) => {
														setValue(
															currentValue === value ? '' : currentValue
														);
														setOpen(false);
													}}
												>
													<Check
														className={cn(
															'mr-2 h-4 w-4',
															value === framework.value
																? 'opacity-100'
																: 'opacity-0'
														)}
													/>
													{framework.label}
												</CommandItem>
											))}
										</CommandGroup>
									</CommandList>
								</Command>
							</PopoverContent>
						</Popover> */}
					</div>
					<Accordion type='single' collapsible>
						{Object.entries(scheduleData).map(([day, day_schedule]) => (
							<AccordionItem key={day} value={day} className='w-full'>
								<div className='flex items-center space-x-6 w-full flex-1'>
									<Switch
										className=''
										checked={day_schedule.is_available}
										onCheckedChange={(checked) =>
											updateAvailability(day, checked)
										}
									/>
									<AccordionTrigger className='flex flex-1 justify-between min-w-44 sm:min-w-60 md:min-w-80'>
										<p>{day.charAt(0).toUpperCase() + day.slice(1)}</p>
										<div className='flex flex-1'></div>
										<p className='uppercase text-gray-300 text-sm px-5 hidden sm:block'>
											{day_schedule.is_available ? 'Available' : 'Unavailable'}
										</p>
										<ChevronDownIcon className='h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200' />
									</AccordionTrigger>
								</div>
								<AccordionContent className='space-y-4 pt-5 border-t'>
									<div className='grid grid-cols-2 gap-4'>
										<div className='space-y-2'>
											<Label htmlFor={`${day}-openingTime`}>Opening Time</Label>
											<Input
												id={`${day}-openingTime`}
												type='time'
												value={day_schedule.operating_hours.start_time?.slice(
													0,
													5
												)}
												onChange={(e) =>
													updateOperatingHours(
														day,
														'start_time',
														e.target.value
													)
												}
											/>
										</div>
										<div className='space-y-2'>
											<Label htmlFor={`${day}-closingTime`}>Closing Time</Label>
											<Input
												id={`${day}-closingTime`}
												type='time'
												value={day_schedule.operating_hours.end_time?.slice(
													0,
													5
												)}
												onChange={(e) =>
													updateOperatingHours(day, 'end_time', e.target.value)
												}
											/>
										</div>
									</div>
									{errors[day] && <p className='text-red-500'>{errors[day]}</p>}

									<div className='space-y-2'>
										<Label>Blocked Times</Label>
										{day_schedule.blocked_hours.map((period, index) => (
											<div key={index} className='space-y-2'>
												<div className='flex items-center space-x-2'>
													<Input
														type='time'
														value={period.start_time.slice(0, 5)}
														onChange={(e) =>
															updateBlockedPeriod(
																day,
																index,
																'start_time',
																e.target.value
															)
														}
														placeholder='Start Time'
													/>
													<Input
														type='time'
														value={period.end_time.slice(0, 5)}
														onChange={(e) =>
															updateBlockedPeriod(
																day,
																index,
																'end_time',
																e.target.value
															)
														}
														placeholder='End Time'
													/>
													<Button
														type='button'
														variant='destructive'
														size='icon'
														onClick={() => removeBlockedPeriod(day, index)}
													>
														<Trash2 className='h-4 w-4' />
													</Button>
												</div>
												{errors[`${day}-blocked-${index}`] && (
													<p className='text-red-500'>
														{errors[`${day}-blocked-${index}`]}
													</p>
												)}
											</div>
										))}
										<div>
											<Button
												type='button'
												onClick={() => addBlockedPeriod(day)}
												className='h-8 w-40'
											>
												Add Blocked Time
											</Button>
										</div>
									</div>
								</AccordionContent>
							</AccordionItem>
						))}
					</Accordion>
					<div className='flex w-full justify-around'>
						{/* <Button variant='outline' type='submit'>
							Close
						</Button> */}
						{cancel_component}
						<Button className='' disabled={isSubmitting} type='submit'>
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
				</form>
			</CardContent>
		</Card>
	);
}

const data: ScheduleData = {
	monday: {
		is_available: true,
		operating_hours: {
			start_time: '10:00:00+00:00',
			end_time: '18:00:00+00:00',
		},
		blocked_hours: [
			{
				start_time: '14:00:00+00:00',
				end_time: '15:00:00+00:00',
			},
		],
	},
	tuesday: {
		is_available: true,
		operating_hours: {
			start_time: '10:00:00+00:00',
			end_time: '18:00:00+00:00',
		},
		blocked_hours: [
			{
				start_time: '14:00:00+00:00',
				end_time: '15:00:00+00:00',
			},
		],
	},
	wednesday: {
		is_available: true,
		operating_hours: {
			start_time: '10:00:00+00:00',
			end_time: '18:00:00+00:00',
		},
		blocked_hours: [],
	},
	thursday: {
		is_available: true,
		operating_hours: {
			start_time: '10:00:00+00:00',
			end_time: '18:00:00+00:00',
		},
		blocked_hours: [],
	},
	friday: {
		is_available: true,
		operating_hours: {
			start_time: '10:00:00+00:00',
			end_time: '18:00:00+00:00',
		},
		blocked_hours: [],
	},
	saturday: {
		is_available: true,
		operating_hours: {
			start_time: '11:00:00+00:00',
			end_time: '16:00:00+00:00',
		},
		blocked_hours: [],
	},
	sunday: {
		is_available: false,
		operating_hours: {
			start_time: '',
			end_time: '',
		},
		blocked_hours: [],
	},
};

const frameworks = [
	{
		value: 'next.js',
		label: 'Next.js',
	},
	{
		value: 'sveltekit',
		label: 'SvelteKit',
	},
	{
		value: 'nuxt.js',
		label: 'Nuxt.js',
	},
	{
		value: 'remix',
		label: 'Remix',
	},
	{
		value: 'astro',
		label: 'Astro',
	},
];
