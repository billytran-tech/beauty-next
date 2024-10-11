'use client';
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader } from '@/components/card';
import { Badge } from '@/components/badge';

const referenceHour = 8;
const WeeklyView = ({ bookings }: { bookings: any[] }) => {
	const [currentDayOffset, setCurrentDayOffset] = useState(0);
	const [currentTime, setCurrentTime] = useState(new Date());

	useEffect(() => {
		const timer = setInterval(() => {
			setCurrentTime(new Date());
		}, 60000);

		return () => clearInterval(timer);
	}, []);

	// console.log()
	// for (let index = 0; index < bookings.length; index++) {
	// 	console.log('BOOKING:\n', bookings[index]);
	// 	console.log('EVENT:\n', transformBookingToCalendarEvent(bookings[index]));
	// }
	const getDates = (startOffset: number) => {
		const dates = [] as Date[];
		const today = new Date();
		const daysOfWeek = [
			'Sunday',
			'Monday',
			'Tuesday',
			'Wednesday',
			'Thursday',
			'Friday',
			'Saturday',
		];

		for (let i = 0; i < 7; i++) {
			const date = new Date(today);
			// console.log('DATE: ', date);
			date.setDate(today.getDate() + startOffset + i);

			dates.push({
				date: date.getDate(),
				day: daysOfWeek[date.getDay()],
				month: date.toLocaleString('default', { month: 'short' }),
				isToday: date.toDateString() === today.toDateString(),
				fullDate: date,
			});
		}

		return dates;
	};

	const weekDates = getDates(currentDayOffset);

	const visibleDates = {
		sm: weekDates.slice(0, 1),
		md: weekDates.slice(0, 2),
		lg: weekDates.slice(0, 4),
	};

	const hours = Array.from(
		{ length: 24 - referenceHour },
		(_, i) => i + referenceHour
	);

	const TimeSlot = ({ hour }) => (
		<div className='h-24 border-t border-gray-200 relative'></div>
	);
	const TimeSlotMain = ({ hour }) => (
		<div className='h-24 border-t border-gray-200 relative'>
			<span className='absolute -top-2.5 left-0 text-xs text-gray-500'>
				{hour === 0
					? `${referenceHour} AM`
					: hour === 12
					? '12 PM'
					: hour > 12
					? `${hour - 12} PM`
					: `${hour} AM`}
			</span>
		</div>
	);

	const CurrentTimeLine = () => {
		const now = currentTime;
		const hours = now.getHours();
		const minutes = now.getMinutes();
		const top = ((hours - referenceHour) * 60 + minutes) * (96 / 60); // Convert to pixels based on our height per hour

		return (
			<div
				className='absolute left-0 right-0 h-0.5 bg-red-500 z-10'
				style={{ top: `${top}px` }}
			>
				{/* <span>{now.toISOString()}</span> */}
				<div className='absolute -left-1 -top-1 w-2 h-2 rounded-full bg-red-500' />
			</div>
		);
	};

	function isSameDate(date1: Date, date2: Date): boolean {
		return (
			date1.getFullYear() === date2.getFullYear() &&
			date1.getMonth() === date2.getMonth() &&
			date1.getDate() === date2.getDate()
		);
	}
	const Event = ({ dateInfo, event_data }) => {
		// console.log('DATE_INFO: ', dateInfo);
		// console.log('=========================');
		// console.log('DATE_INFO_FULL_DATE: ', dateInfo.fullDate);
		// console.log('EVENT_DATA_DATE: ', event_data.start_time);
		// console.log(isSameDate(dateInfo.fullDate, event_data.start_time));
		// console.log('=========================\n\n');
		// console.log(IS);
		// if (!dateInfo.isToday) return null;
		if (!isSameDate(dateInfo.fullDate, event_data.start_time)) return null;
		// const event_data = transformBookingToCalendarEvent(booking);

		const start_hour =
			event_data.start_time.getHours() +
			event_data.start_time.getMinutes() / 60 -
			referenceHour;

		const end_hour =
			event_data.end_time.getHours() +
			event_data.end_time.getMinutes() / 60 -
			referenceHour;

		const start_top = start_hour * 96;
		// const height = start_hour
		// console.log('START_HOUR: ', start_hour);
		// console.log('END_HOUR: ', end_hour);
		// const referenceHour = 9;
		// const start_hour = 10.9 - referenceHour; // 7 PM
		// const end_hour = 11 - referenceHour; // 8 PM
		const startTop = start_hour * 96; // 14px per hour
		const height = (end_hour - start_hour) * 96;

		return (
			<div
				className='absolute bg-[#B5FAFF] bg-opacity-5 cursor-pointer left-2 right-2 rounded-md border border-[#00bfcc] p-1 z-20 shadow-md hover:shadow-lg'
				style={{
					top: `${startTop}px`,
					height: `${height}px`,
				}}
			>
				<div className='flex flex-col h-full '>
					<p className='sm:text-sm lg:text-base font-semibold text-[#00BFCC]'>
						{/* {event_data.start_time.getHours()}:
						{event_data.start_time.getMinutes()} -
						{event_data.end_time.getHours()}:{event_data.end_time.getMinutes()} */}
						{event_data.start_time
							.toLocaleTimeString()
							.slice(
								0,
								event_data.start_time.toLocaleTimeString().lastIndexOf(':')
							)}{' '}
						-{' '}
						{event_data.end_time
							.toLocaleTimeString()
							.slice(
								0,
								event_data.end_time.toLocaleTimeString().lastIndexOf(':')
							)}
						{/* 05:00 - 07:00 */}
					</p>
					<p className='truncate font-medium md:text-sm lg:text-base'>
						{event_data.service_name}
					</p>
					{/* <div className='flex justify-between items-center md:flex-col lg:flex-row'>
						<div className='flex items-center space-x-2'>
							<div className='h-8 w-8 bg-gray-500 rounded-full'></div>
							<p className='md:text-sm lg:text-base'>
								{event_data.customer_name}
							</p>
						</div>
						<Badge className='w-fit bg-[#DCFFDB] text-[#14AC0F] h-6 text-xs'>
							Confirmed
						</Badge>
					</div> */}
				</div>
			</div>
		);
	};

	const DayColumn = ({ dateInfo }) => (
		<Card className='border-none shadow-none h-[calc(100vh-200px)] flex flex-col'>
			<CardContent className='flex-1 p-2 relative'>
				<div className='relative' style={{ height: '336px' }}>
					{' '}
					{/* 24 hours * 14px */}
					{hours.map((hour) => (
						<TimeSlot key={hour} hour={hour} />
					))}
					<CurrentTimeLine />
					{bookings.map((item, idx) => (
						<Event
							key={idx}
							dateInfo={dateInfo}
							event_data={transformBookingToCalendarEvent(item)}
						/>
					))}
				</div>
			</CardContent>
		</Card>
	);

	return (
		<div className='w-full '>
			<div className='flex justify-between items-center mb-4 sticky top-14 bg-white z-40 py-2'>
				<h2 className='text-xl font-semibold'>
					{weekDates[0].month} {weekDates[0].date} - {weekDates[6].month}{' '}
					{weekDates[6].date}
				</h2>
				<div className='flex gap-2'>
					<button
						onClick={() => setCurrentDayOffset((prev) => prev - 1)}
						className='text-sm text-gray-600 hover:text-gray-900'
					>
						Previous
					</button>
					<button
						onClick={() => setCurrentDayOffset(0)}
						className='text-sm text-[#00BFCC] hover:text-blue-800'
					>
						Today
					</button>
					<button
						onClick={() => setCurrentDayOffset((prev) => prev + 1)}
						className='text-sm text-gray-600 hover:text-gray-900'
					>
						Next
					</button>
				</div>
			</div>
			<div className='flex-1 grid grid-cols-1 sm:hidden sticky top-24'>
				{visibleDates.sm.map((dateInfo, index) => (
					<div key={index} className='text-center py-2 bg-white border-b'>
						<div
							className={`font-semibold ${
								dateInfo.isToday ? 'text-[#00BFCC]' : ''
							}`}
						>
							{dateInfo.day}
						</div>
						<div className='text-2xl font-bold'>{dateInfo.date}</div>
						<div className='text-sm text-gray-500'>{dateInfo.month}</div>
					</div>
				))}
			</div>
			<div className='flex-1 hidden sm:grid md:hidden grid-cols-2 sticky top-24'>
				{visibleDates.md.map((dateInfo, index) => (
					<div key={index} className='text-center py-2 bg-white  border-b'>
						<div
							className={`font-semibold ${
								dateInfo.isToday ? 'text-[#00BFCC]' : ''
							}`}
						>
							{dateInfo.day}
						</div>
						<div className='text-2xl font-bold'>{dateInfo.date}</div>
						<div className='text-sm text-gray-500'>{dateInfo.month}</div>
					</div>
				))}
			</div>
			<div className='flex-1 hidden md:grid grid-cols-4 sticky top-24 z-30'>
				{visibleDates.lg.map((dateInfo, index) => (
					<div
						key={index}
						className={`text-center py-2  border-b ${
							dateInfo.isToday ? 'bg-[#B5FAFF] bg-opacity-40 ' : 'bg-white'
						}`}
					>
						<div
							className={`font-semibold ${
								dateInfo.isToday ? 'text-[#00BFCC]' : ''
							}`}
						>
							{dateInfo.day}
						</div>
						<div className='text-2xl font-bold'>{dateInfo.date}</div>
						<div className='text-sm text-gray-500'>{dateInfo.month}</div>
					</div>
				))}
			</div>

			<div className='flex w-full'>
				<div className='h-screen w-12 py-2'>
					{hours.map((hour) => (
						<TimeSlotMain key={hour} hour={hour} />
					))}
				</div>

				{/* Small screens - 1 day */}
				<div className='flex-1 grid grid-cols-1 sm:hidden'>
					{visibleDates.sm.map((dateInfo, index) => (
						<DayColumn key={index} dateInfo={dateInfo} />
					))}
				</div>

				{/* Medium screens - 3 days */}
				<div className='flex-1 hidden sm:grid md:hidden grid-cols-2'>
					{visibleDates.md.map((dateInfo, index) => (
						<DayColumn key={index} dateInfo={dateInfo} />
					))}
				</div>

				{/* Large screens - 7 days */}
				<div className='flex-1 hidden md:grid grid-cols-4'>
					{visibleDates.lg.map((dateInfo, index) => (
						<DayColumn key={index} dateInfo={dateInfo} />
					))}
				</div>
			</div>
		</div>
	);
};

export default WeeklyView;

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
		start_time: '2024-10-13T09:00:00+02:00',
		end_time: '2024-10-13T09:45:00+02:00',
	},
	appointment_location: null,
	comments: null,
};

function transformBookingToCalendarEvent(booking) {
	return {
		_id: booking._id,
		service_name: booking.service.service_name,
		start_time: new Date(booking.appointment_date.start_time),
		end_time: new Date(booking.appointment_date.end_time),
		customer_name: booking.customer.name,
		profile_picture_url: booking.customer.profile_picture_url || '',
		booking_status: booking.booking_status,
	};
}
