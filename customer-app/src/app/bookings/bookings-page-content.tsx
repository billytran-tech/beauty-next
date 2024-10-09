'use client';
import React from 'react';
import { BookingList } from './components/booking-list';
import { BookingsDisplay } from './components/booking-display';
import { AdditionalServices } from './components/additional-services';
import { Booking } from './components/data';
import { useBooking } from './use-booking';

export default function BookingsPageContent({
	bookings,
}: {
	bookings: Booking[];
}) {
	const [booking] = useBooking();
	return (
		<div className='flex flex-row w-full md:h-[calc(100vh-100px)] '>
			<BookingList items={bookings} />

			{/* <BookingList */}
			{/* Booking Info Content */}
			<div
				className={`${
					booking.selected === null ? 'hidden md:flex' : ''
				}  md:flex flex-col lg:flex-row md:w-1/2 lg:w-[70%] overflow-y-scroll pb-6`}
			>
				<div className='md:flex w-full lg:w-[70%] h-full'>
					<BookingsDisplay bookings={bookings} />
				</div>

				<div className='lg:flex w-full lg:w-[30%] h-full'>
					<AdditionalServices />
				</div>
			</div>
		</div>
	);
}
