import React from 'react';
import schedule from './schedule.json';
// import Container from '@/app/components/Container';
import Image from 'next/image';
import { Icon } from '@iconify/react';
import { Badge } from '@/components/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/avatar';
import { Booking } from '../bookings/components/data';

import { ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react';

const SCHEDULE_HEIGHT = 1440;
const MINUTES_IN_BUSINESS_DAY = 600;

const getCurrentDate = () => {
	const currentDate = new Date();
	const options = {
		weekday: 'long',
		month: 'short',
		day: 'numeric',
	} as Intl.DateTimeFormatOptions;
	return currentDate.toLocaleDateString('en-ZA', options);
};

function getMinutesSince9AM() {
	const now = new Date();
	const currentHour = now.getHours();
	const currentMinute = now.getMinutes();

	const targetHour = 8; // 9 AM
	const targetMinute = 0; // 0 minutes

	let minutesSince9AM = 60;

	if (currentHour > targetHour) {
		// Calculate minutes after 9 AM
		minutesSince9AM = (currentHour - targetHour) * 60 + currentMinute;
	} else if (currentHour === targetHour) {
		// It's 9 AM or later, but before 10 AM
		minutesSince9AM = currentMinute;
	} else {
		// It's before 9 AM, so calculate minutes until tomorrow's 9 AM
		minutesSince9AM = (24 - targetHour + currentHour) * 60 - currentMinute;
	}

	return minutesSince9AM;
}

const renderDayProgressBar = () => {
	const minutesSince9AM = getMinutesSince9AM();

	if (minutesSince9AM < 0 || minutesSince9AM > MINUTES_IN_BUSINESS_DAY) {
		return null;
	}

	return (
		<div
			className='absolute left-[40px] z-30 h-[2px] w-[calc(100%-35px)] bg-[#00BFCC]'
			style={{
				top: `${
					(SCHEDULE_HEIGHT * minutesSince9AM) / MINUTES_IN_BUSINESS_DAY + 60
				}px`,
			}}
		>
			<div className='relative left-0 top-[-3px] h-2 w-2 rounded-full border-2 border-[#00BFCC] bg-[#00BFCC]'></div>
		</div>
	);
};

const renderHourBlock = (hour: string) => {
	return (
		<div className='flex h-36 flex-row'>
			<div className='w-12 text-sm text-subdued'>
				<div className='-translate-y-[50%]'>{hour}</div>
			</div>
			<div className='grid flex-1 grid-cols-1 divide-y border-t-2'>
				<div></div>
				<div></div>
			</div>
		</div>
	);
};

const Schedule = () => {
	// const calendar_session = transformBookingToCalendarSession(booking);
	// const badge = (
	// 	<Badge className='bg-[#B5FAFF] text-[#00BFCC] rounded-lg font-normal text-xs'>
	// 		Confimred
	// 	</Badge>
	// );
	// const startTimeMinutes = 60;
	// const endTimeMinutes = 180;
	// const start_time = calendar_session.start_time;
	// const end_time = calendar_session.end_time;
	// const service_name = calendar_session.service_name;
	// const customer_name = calendar_session.customer_name;
	// const profile_picture_url = calendar_session.profile_picture_url;

	return (
		<div>
			<div className='relative space-y-4'>
				<div className='flex justify-between gap-2 sm:items-center'>
					<h1 className='text-xl font-bold'>Schedule</h1>
					<div className='font-bold text-[#00BFCC]'>{getCurrentDate()}</div>
				</div>
				<div className='relative left-0 z-30 flex w-full flex-row'>
					{renderDayProgressBar()}
				</div>
				<div className='ml-10 flex flex-row'>
					{schedule.map(({ id: id, day }) => (
						<h2
							key={id}
							className='ml-8 flex flex-1 flex-row items-center space-x-1 text-lg font-bold last:hidden md:last:flex'
						>
							<div>{day}</div>
							{/* <ChevronDown color='#6c7688' /> */}
						</h2>
					))}
				</div>
				<div className='relative flex bg-screen-foreground'>
					<div className='absolute z-10 w-full flex-1'>
						{renderHourBlock('9 AM')}
						{renderHourBlock('10 AM')}
						{renderHourBlock('11 AM')}
						{renderHourBlock('12 PM')}
						{renderHourBlock('1 PM')}
						{renderHourBlock('2 PM')}
						{renderHourBlock('3 PM')}
						{renderHourBlock('4 PM')}
						{renderHourBlock('5 PM')}
						{renderHourBlock('6 PM')}
					</div>
					<div
						className={`relative top-0 z-20 flex h-[1440px] w-full flex-row gap-4 pl-16`}
					>
						{schedule.map(({ id: id, sessions }) => {
							return (
								<div
									key={id}
									className='relative flex flex-grow flex-col last:hidden md:last:flex'
								>
									{sessions.map(
										({
											id: classId,
											name,
											startTime,
											endTime,
											startTimeMinutes,
											endTimeMinutes,
											pet,
											petType,
											profilePhoto,
										}) => {
											const badge =
												petType == 'dog' ? (
													<Badge variant='blue'>Dog</Badge>
												) : (
													<Badge variant='red'>Cat</Badge>
												);
											return (
												<div
													key={classId}
													className='hover:z-100 absolute flex w-full cursor-pointer flex-col justify-between space-y-2 rounded-md border bg-offset bg-screen-background p-3 text-primary transition duration-150 hover:scale-[1.01] hover:bg-screen-foreground hover:shadow-md'
													style={{
														height: `${Math.round(
															(SCHEDULE_HEIGHT *
																(endTimeMinutes - startTimeMinutes)) /
																MINUTES_IN_BUSINESS_DAY
														)}px`,
														top: `${Math.round(
															(SCHEDULE_HEIGHT * startTimeMinutes) /
																MINUTES_IN_BUSINESS_DAY
														)}px`,
													}}
												>
													<div>
														<div className='text-md font-medium text-[#00BFCC]'>
															{startTime} - {endTime}
														</div>
														<div className='text-md truncate font-medium'>
															{name}
														</div>
													</div>
													<div className='text-md flex items-end gap-2'>
														<div className='relative flex flex-1 items-center gap-2 font-medium'>
															<Image
																className='relative h-7 w-7 rounded-full border border-gray-300'
																fill
																quality={50}
																sizes='100px'
																src={`/pet_photos/${profilePhoto}.jpg`}
																alt={`Photo of ${name}`}
																priority
															/>
															{pet}
														</div>
														{badge}
													</div>
												</div>
											);
										}
									)}
								</div>
							);
						})}
					</div>
				</div>
			</div>
		</div>
	);
};

// import React from 'react';

type ContainerProps = {
	children: React.ReactNode;
	className?: string;
};

const Container = ({ children, className }: ContainerProps) => {
	return (
		<div className={`bg-screen-foreground ${className} rounded-lg border p-4`}>
			{children}
		</div>
	);
};

interface BookingProps {
	booking: Booking;
}
// export default Container;
const CalendarCard = ({ booking }: BookingProps) => {
	console.log(booking, 'BOOKING');
	const bookingStatusBadgeColor = () => {
		switch (booking.booking_status) {
			case 'confirmed':
				return 'bg-[#DCFFDB] text-[#14AC0F]';
			case 'cancelled':
				return 'bg-[#FFDBDB] text-[#AD0000]';
			case 'pending':
				return 'bg-[#FFF7DB] text-[#B88F00]';
			case 'reschedule_pending':
				return 'bg-[#FFF7DB] text-[#B88F00]';
			case 'rejected':
				return 'bg-[#FFDBDB] text-[#AD0000]';
			case 'completed':
				return 'bg-[#B5FAFF] text-[#00BFCC]';
			case 'in_progress':
				return 'bg-[#B5FAFF] text-[#00BFCC]';
			case 'no show':
				return 'bg-[#B5FAFF] text-[#00BFCC]';
			default:
				break;
		}
	};
	return (
		<div className='flex p-2 full border rounded-2xl space-x-3 xl:space-x-4 items-center hover:bg-gray-200 cursor-pointer'>
			<Avatar className='w-10 h-10 lg:w-12 lg:h-12 border border-black'>
				<AvatarImage
					src={`${booking.merchant.profile_picture_url}`}
					alt='user avatar'
				/>
				<AvatarFallback>{booking.merchant.name[0]}</AvatarFallback>
			</Avatar>

			<div className='flex-1 space-y-px lg:space-y-1'>
				<div className='flex justify-between items-center'>
					<p className='font-semibold text-sm lg:text-base'>
						{booking.merchant.name}
					</p>
					<Badge
						className={`${bookingStatusBadgeColor()} rounded-lg font-normal text-xs`}
					>
						{booking.booking_status}
					</Badge>
				</div>
				<p className='text-xs md:text-sm'>
					You&apos;re booked for{' '}
					<span className='font-semibold'>{booking.service.service_name}</span>{' '}
				</p>
				<div className='flex justify-between'>
					<div className='flex items-center space-x-2 xl:space-x-6 text-gray-400 text-xs sm:text-sm'>
						<p className='flex space-x-px xl:space-x-2 items-center'>
							<Icon
								className='text-[#00bfcc]'
								icon='svg-spinners:clock'
								width='10'
								height='10'
							/>{' '}
							<span>{booking.service.duration_minutes} mins</span>
						</p>
						{/* <p className='flex space-x-px items-center'>
							<Icon
								className='text-[#00bfcc]'
								icon='tdesign:location'
								width='10'
								height='10'
							/>{' '}
							<span>123 Main Rd</span>
						</p> */}
					</div>
					{/* <p className='font-semibold text-sm md:text-base xl:text-lg'>
						{booking.service.price.currency} {booking.service.price.amount}
					</p> */}
					<p className='font-semibold text-sm sm:text-base xl:text-lg'>
						{booking.service.price.currency.symbol}{' '}
						{booking.service.price.amount}
					</p>
				</div>
			</div>
		</div>
	);
};

export default Schedule;

const booking = {
	_id: '650f05be63e0e32556cece98',
	customer: {
		id: '11b34814',
		name: 'Steve',
		profile_picture_url: null,
	},
	merchant: {
		id: '4814270',
		profile_picture_url: null,
		name: 'Emanual ',
	},
	service: {
		_id: 'c7caa70',
		service_name: 'Classic Haircut',
		duration_minutes: 45,
		out_call: true,
		description:
			'A timeless haircut that suits your style and preferences. Our experienced barbers will give you a fresh look.',
		images: [],
		price: {
			currency: {
				symbol: 'CA$',
				name: 'Canadian Dollar',
				code: 'CAD',
			},
			amount: 25,
		},
		owner_id: '4814270',
	},
	date_created: '2023-09-23T15:35:26.988265+00:00',
	booking_status: 'Pending',
	payment_status: 'Pending',
	appointment_date: {
		start_time: '2023-09-25T09:00:00+02:00',
		end_time: '2023-09-25T09:45:00+02:00',
	},
	appointment_location: null,
	comments: null,
};

function transformBookingToCalendarSession(booking) {
	return {
		_id: booking._id,
		service_name: booking.service.service_name,
		start_time: booking.appointment_date.start_time,
		end_time: booking.appointment_date.end_time,
		customer_name: booking.customer.name,
		profile_picture_url: booking.customer.profile_picture_url || '',
		booking_status: booking.booking_status,
	};
}

// Example usage:
