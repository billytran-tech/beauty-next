import React from 'react';
import { BookingList } from './components/booking-list';
import { BookingsDisplay } from './components/booking-display';
import { AdditionalServices } from './components/additional-services';
import { bookings } from './components/data';

const BookingsPage = () => {
	return (
		<div className='flex flex-row w-full md:h-[calc(100vh-100px)] '>
			<BookingList items={bookings} />

			{/* Booking Info Content */}
			<div className='hidden md:flex flex-col lg:flex-row md:w-1/2 lg:w-[70%] overflow-y-scroll pb-6'>
				<div className='hidden md:flex w-full lg:w-[70%] h-full'>
					<BookingsDisplay bookings={bookings} />
				</div>

				<div className='lg:flex w-full lg:w-[30%] h-full'>
					<AdditionalServices />
				</div>
			</div>
		</div>
	);
};

export default BookingsPage;
