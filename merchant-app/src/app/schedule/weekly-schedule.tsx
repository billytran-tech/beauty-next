'use client';
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader } from '@/components/card';
import { Badge } from '@/components/badge';

const WeeklyView = () => {
	const [currentDayOffset, setCurrentDayOffset] = useState(0);
	const [currentTime, setCurrentTime] = useState(new Date());

	useEffect(() => {
		const timer = setInterval(() => {
			setCurrentTime(new Date());
		}, 60000);

		return () => clearInterval(timer);
	}, []);

	const getDates = (startOffset) => {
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
		md: weekDates.slice(0, 3),
		lg: weekDates.slice(0, 5),
	};

	const hours = Array.from({ length: 24 }, (_, i) => i);

	const TimeSlot = ({ hour }) => (
		<div className='h-16 border-t border-gray-200 relative'></div>
	);
	const TimeSlotMain = ({ hour }) => (
		<div className='h-16 border-t border-gray-200 relative'>
			<span className='absolute -top-2.5 left-0 text-xs text-gray-500'>
				{hour === 0
					? '12 AM'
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
		const top = (hours * 60 + minutes) * (64 / 60); // Convert to pixels based on our height per hour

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

	const Event = ({ dateInfo }) => {
		if (!dateInfo.isToday) return null;

		const startHour = 5; // 7 PM
		const endHour = 7; // 8 PM
		const startTop = startHour * 64; // 14px per hour
		const height = (endHour - startHour) * 64;

		return (
			<div
				className='absolute cursor-pointer left-2 right-2 rounded-md border border-[#00bfcc] p-1 z-20 shadow-md hover:shadow-lg bg-white'
				style={{
					top: `${startTop}px`,
					height: `${height}px`,
				}}
			>
				<div className='flex flex-col h-full lg:space-y-2'>
					<p className='text-md font-semibold text-[#00BFCC]'>05:00 - 07:00</p>
					<p className='truncate font-medium'>Classic Haircut</p>
					<div className='flex justify-between items-center'>
						<div className='flex items-center space-x-2'>
							<div className='h-10 w-10 bg-gray-500 rounded-full'></div>
							<p>Tshiamo</p>
						</div>
						<Badge className='w-fit bg-[#DCFFDB] text-[#14AC0F] h-6 text-xs'>
							Confirmed
						</Badge>
					</div>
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
					<Event dateInfo={dateInfo} />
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
					<div className='text-center py-2 bg-white border-b'>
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
			<div className='flex-1 hidden sm:grid md:hidden grid-cols-3 sticky top-24'>
				{visibleDates.md.map((dateInfo, index) => (
					<div className='text-center py-2 bg-white  border-b'>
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
			<div className='flex-1 hidden md:grid grid-cols-5 sticky top-24 z-30'>
				{visibleDates.lg.map((dateInfo, index) => (
					<div className='text-center py-2 bg-white border-b'>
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
				<div className='flex-1 hidden sm:grid md:hidden grid-cols-3'>
					{visibleDates.md.map((dateInfo, index) => (
						<DayColumn key={index} dateInfo={dateInfo} />
					))}
				</div>

				{/* Large screens - 7 days */}
				<div className='flex-1 hidden md:grid grid-cols-5'>
					{visibleDates.lg.map((dateInfo, index) => (
						<DayColumn key={index} dateInfo={dateInfo} />
					))}
				</div>
			</div>
		</div>
	);
};

export default WeeklyView;
