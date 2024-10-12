import React from 'react';
import BookingsPageContent from './bookings-page-content';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/tabs';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import WeeklyView from './components/weekly-schedule';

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

	return (
		<Tabs defaultValue='calendar' className=''>
			<TabsList className='bg-[#f7f7f7] grid w-full grid-cols-2 md:max-w-[300px]'>
				<TabsTrigger value='calendar' className='data-[state=active]:bg-white'>
					Schedule
				</TabsTrigger>
				<TabsTrigger value='bookings' className='data-[state=active]:bg-white'>
					Bookings List
				</TabsTrigger>
			</TabsList>
			<TabsContent value='calendar'>
				<WeeklyView bookings={myBookings} />;
			</TabsContent>
			<TabsContent value='bookings'>
				<BookingsPageContent bookings={myBookings} />
			</TabsContent>
		</Tabs>
	);

	// return <BookingsPageContent bookings={myBookings} />;
}
