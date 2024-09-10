'use client';
import React from 'react';
import { BookingList } from './components/booking-list';
import { BookingsDisplay } from './components/booking-display';
import { bookings } from './components/data';
import { useBooking } from './use-booking';
import Image from 'next/image';

const BookingsPage = () => {
	const [booking] = useBooking();

	return (
		<div className='flex flex-row md:h-[calc(100vh-100px)]'>
			<div
				className={`${
					booking.selected === null
						? 'w-full md:w-1/2 lg:w-[40%]'
						: 'hidden md:flex md:w-1/2 lg:w-[40%]'
				}`}
			>
				<BookingList items={bookings} />
			</div>
			{/* Booking Info Content */}
			<div
				className={`${
					booking.selected === null
						? 'hidden'
						: 'flex relative flex-col overflow-y-scroll pb-6 border-2 border-blue-600 border-dashed w-full md:w-1/2 lg:w-[60%]'
				}`}
			>
				<BookingsDisplay bookings={bookings} />
			</div>
			{booking.selected === null ? (
				<div className='hidden md:flex h-full md:w-1/2 lg:w-[60%] flex-col px-2 space-y-6 py-6 bg-[#FBFBFB]'>
					<div className='h-full flex items-center justify-center '>
						<div className='flex md:flex-row flex-col space-x-6 rounded-xl  p-3  -mt-32 h-fit'>
							{/* <Image
								src='/images/undraw_click_here_re_y6uq.png'
								width={300}
								height={300}
								alt='Picture of the author'
							/> */}
						</div>
					</div>
				</div>
			) : null}
		</div>
	);
};

export default BookingsPage;
