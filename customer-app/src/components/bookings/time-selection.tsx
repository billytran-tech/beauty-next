'use client';
import React, { useState } from 'react';

const formatDateParts = (dateString: string) => {
	const date = new Date(dateString);
	const weekday = date
		.toLocaleDateString('en-GB', { weekday: 'short' })
		.toUpperCase();
	const dayMonth = date
		.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
		.toUpperCase();
	return { weekday, dayMonth };
};

export default function DateTimeSelector({
	availability,
}: {
	availability: any;
}) {
	const [selectedDate, setSelectedDate] = useState<string>('');
	const [selectedSlot, setSelectedSlot] = useState();

	return (
		<div className=''>
			<div className='max-w-80  sm:max-w-[600px] flex gap-5 overflow-x-scroll'>
				{Object.keys(availability).map((date) => {
					const { weekday, dayMonth } = formatDateParts(date);
					return (
						<div
							key={date}
							onClick={() => setSelectedDate(date)}
							className='border h-[80px] w-[80px] min-w-[80px] min-h-[80px] data-[state=active]:bg-[#B5FAFF]'
						>
							<div key={date} className='flex flex-col space-y-2'>
								<p>{weekday}</p>
								<p className='font-bold text-xl'>{dayMonth}</p>
							</div>
						</div>
					);
				})}
			</div>

			<div>
				<p className='uppercase'>available slots</p>
			</div>
			<div className='flex gap-5 flex-wrap'>
				{availability[selectedDate]?.map((slot: any, idx: any) => (
					<div
						key={idx}
						className={`border p-2 rounded-lg ${
							selectedSlot === slot ? 'bg-[#B5FAFF]' : ''
						}`}
						onClick={() => setSelectedSlot(slot)}
					>
						{slot}
					</div>
				))}
			</div>
		</div>
	);
}
