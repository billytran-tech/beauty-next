import React from 'react';
import BookingsPageContent from './bookings-page-content';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export default async function BookingsPage() {
	const session = await getServerSession(authOptions);
	const response = await fetch(
		`${process.env.API_URL}/bookings/merchant/my-bookings`,
		{
			headers: {
				'Content-Type': 'application/json',
				Authorization: `Bearer ${session?.user.access_token}`,
			},
		}
	);
	const myBookings = await response.json();

	return <BookingsPageContent bookings={myBookings} />;
}
