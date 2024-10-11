import React from 'react';
import WeeklyView from './weekly-schedule';
import { authOptions } from '@/lib/auth';
import { getServerSession } from 'next-auth';

export default async function SchedulePage() {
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
	// console.log('MY BOOKINGS:\n', myBookings);
	// const response = await fetch(
	// 	`${process.env.API_URL}/merchant/get-my-profile`,
	// 	{
	// 		headers: {
	// 			'Content-Type': 'application/json',
	// 			Authorization: `Bearer ${session?.user.access_token}`,
	// 		},
	// 	}
	// );
	// const schedule = await response.json();
	// console.log('SCHEDULE:\n', schedule.schedule.daily_schedule);
	// return <Schedule />;

	return <WeeklyView bookings={myBookings} />;
}

const session = {
	_id: '',
	service_name: '',
	start_time: '',
	end_time: '',
	customer_name: '',
	profile_picture_url: '',
	booking_status: '',
};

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
		start_time: '2023-09-25T09:00:00+02:00',
		end_time: '2023-09-25T09:45:00+02:00',
	},
	appointment_location: null,
	comments: null,
};
