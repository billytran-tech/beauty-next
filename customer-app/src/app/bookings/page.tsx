// 'use client';
import React from 'react';
import { BookingList } from './components/booking-list';
import { BookingsDisplay } from './components/booking-display';
import { AdditionalServices } from './components/additional-services';
import { bookings } from './components/data';
import { getMyBookings } from './data/actions';
import BookingsPageContent from './bookings-page-content';
// import { revalidateBooking } from '../actions';
// import { useBooking } from './use-booking';

export default async function BookingsPage() {
	// const booking = useBooking();
	const myBookings = (await getMyBookings()).message;
	// const rev = await revalidateBooking();
	// console.log('MY BOOKINGS:\n', myBookings);
	return <BookingsPageContent bookings={myBookings} />;
	// return (
	// 	<div className='flex flex-row w-full md:h-[calc(100vh-100px)] '>
	// 		<BookingList items={myBookings} />
	// 		{/* <BookingList */}
	// 		{/* Booking Info Content */}
	// 		<div className='hidden md:flex flex-col lg:flex-row md:w-1/2 lg:w-[70%] overflow-y-scroll pb-6'>
	// 			<div className='hidden md:flex w-full lg:w-[70%] h-full'>
	// 				<BookingsDisplay bookings={myBookings} />
	// 			</div>

	// 			<div className='lg:flex w-full lg:w-[30%] h-full'>
	// 				<AdditionalServices />
	// 			</div>
	// 		</div>
	// 	</div>
	// );
}

// export default BookingsPage;
