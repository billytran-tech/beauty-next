'use client';
import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/card';
import { Badge } from '@/components/badge';

interface Booking {
	_id: string;
	customer: {
		id: string;
		name: string;
		profile_picture_url: string | null;
	};
	merchant: {
		id: string;
		profile_picture_url: string | null;
		name: string;
	};
	service: {
		_id: string;
		service_name: string;
		duration_minutes: number;
		out_call: boolean;
		description: string;
		images: string[];
		price: {
			currency: {
				symbol: string;
				name: string;
				code: string;
			};
			amount: number;
		};
		owner_id: string;
	};
	date_created: string;
	booking_status: string;
	payment_status: string;
	appointment_date: {
		start_time: string;
		end_time: string;
	};
	appointment_location: string | null;
	comments: string | null;
}

interface CalendarEvent {
	_id: string;
	service_name: string;
	start_time: Date;
	end_time: Date;
	customer_name: string;
	profile_picture_url: string;
	booking_status: string;
}

interface DateInfo {
	date: number;
	day: string;
	month: string;
	isToday: boolean;
	fullDate: Date;
}

const referenceHour = 8;

const WeeklyView: React.FC<{ bookings: Booking[] }> = ({ bookings }) => {
	const [currentDayOffset, setCurrentDayOffset] = useState<number>(0);
	const [currentTime, setCurrentTime] = useState<Date>(new Date());

	useEffect(() => {
		const timer = setInterval(() => {
			setCurrentTime(new Date());
		}, 60000);

		return () => clearInterval(timer);
	}, []);

	const getDates = (startOffset: number): DateInfo[] => {
		const dates: DateInfo[] = [];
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

	const TimeSlot: React.FC<{ hour: number }> = ({ hour }) => (
		<div className='h-24 border-t border-gray-200 relative'></div>
	);

	const TimeSlotMain: React.FC<{ hour: number }> = ({ hour }) => (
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

	const CurrentTimeLine: React.FC = () => {
		const now = currentTime;
		const hours = now.getHours();
		const minutes = now.getMinutes();
		const top = ((hours - referenceHour) * 60 + minutes) * (96 / 60);

		return (
			<div
				className='absolute left-0 right-0 h-0.5 bg-red-500 z-10'
				style={{ top: `${top}px` }}
			>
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

	const Event: React.FC<{ dateInfo: DateInfo; event_data: CalendarEvent }> = ({
		dateInfo,
		event_data,
	}) => {
		if (!isSameDate(dateInfo.fullDate, event_data.start_time)) return null;

		const start_hour =
			event_data.start_time.getHours() +
			event_data.start_time.getMinutes() / 60 -
			referenceHour;

		const end_hour =
			event_data.end_time.getHours() +
			event_data.end_time.getMinutes() / 60 -
			referenceHour;

		const startTop = start_hour * 96;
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
						{event_data.start_time
							.toLocaleTimeString()
							.slice(
								0,
								event_data.start_time.toLocaleTimeString().lastIndexOf(':')
							)}{' '}
						-
						{event_data.end_time
							.toLocaleTimeString()
							.slice(
								0,
								event_data.end_time.toLocaleTimeString().lastIndexOf(':')
							)}
					</p>
					<p className='truncate font-medium md:text-sm lg:text-base'>
						{event_data.service_name}
					</p>
				</div>
			</div>
		);
	};

	const DayColumn: React.FC<{ dateInfo: DateInfo }> = ({ dateInfo }) => (
		<Card className='border-none shadow-none h-[calc(100vh-200px)] flex flex-col'>
			<CardContent className='flex-1 p-2 relative'>
				<div className='relative' style={{ height: '336px' }}>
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

				<div className='flex-1 grid grid-cols-1 sm:hidden'>
					{visibleDates.sm.map((dateInfo, index) => (
						<DayColumn key={index} dateInfo={dateInfo} />
					))}
				</div>

				<div className='flex-1 hidden sm:grid md:hidden grid-cols-2'>
					{visibleDates.md.map((dateInfo, index) => (
						<DayColumn key={index} dateInfo={dateInfo} />
					))}
				</div>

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

function transformBookingToCalendarEvent(booking: Booking): CalendarEvent {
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
