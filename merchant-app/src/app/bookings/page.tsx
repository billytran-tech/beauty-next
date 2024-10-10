import React from 'react';
import { BookingList } from './components/booking-list';
import { BookingsDisplay } from './components/booking-display';
import { bookings } from './components/data';
import { useBooking } from './use-booking';
import Image from 'next/image';
import BookingsPageContent from './bookings-page-content';
import { getMyBookings } from './data/actions';

export default async function BookingsPage() {
	// const booking = useBooking();
	const myBookings = (await getMyBookings()).message;
	// const rev = await revalidateBooking();
	// console.log('MY BOOKINGS:\n', myBookings);
	return <BookingsPageContent bookings={myBookings} />;
}
