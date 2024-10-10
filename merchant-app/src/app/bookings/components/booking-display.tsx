'use client';
import React from 'react';
import { Icon } from '@iconify/react';
import { Button } from '@/components/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/avatar';
import { Booking } from './data';
import { useBooking } from '../use-booking';
import { ChevronLeft } from 'lucide-react';

interface BookingDisplayProps {
	bookings: Booking[];
}
export function BookingsDisplay({ bookings }: BookingDisplayProps) {
	const [booking, setBooking] = useBooking();

	const booking_item =
		bookings.find((item) => item._id === booking.selected) || null;
	// console.log(item);
	return (
		<div className='flex h-full  flex-col bg-gray-100 px-2 space-y-6 py-6'>
			<div className='flex flex-col justify-between space-y-4 md:space-y-0 xl:flex-row  '>
				<div className='flex space-x-2  md:space-x-4 items-center'>
					<Button
						size='icon'
						variant='ghost'
						className='md:hidden '
						onClick={() =>
							setBooking({
								...booking,
								selected: null,
							})
						}
					>
						<ChevronLeft className='text-gray-700' />
					</Button>
					<Avatar className='h-12 w-12 border border-black'>
						<AvatarImage
							src={`${booking_item?.merchant.profile_picture_url}`}
							alt='user avatar'
						/>
						<AvatarFallback>{booking_item?.merchant.name[0]}</AvatarFallback>
					</Avatar>
					<div>
						<p className='font-semibold'>{booking_item?.merchant.name}</p>
						<p className='text-sm text-gray-600'>Profession</p>
					</div>
				</div>

				{/* <div className='flex space-x-5 border-2 border-red-700 border-dashed w-full xl:w-1/2'>
					<Button variant='outline' className='space-x-2  px-2 w-full h-10'>
						<Icon
							className='text-[#00bfcc]'
							icon='carbon:user-profile-alt'
							width='20'
							height='20'
						/>
						<span>View Profile</span>
					</Button>
					<Button className='space-x-2 w-full h-10'>
						<Icon
							className='text-white'
							icon='fluent:chat-multiple-28-regular'
							width='20'
							height='20'
						/>
						<span>Chat</span>
					</Button>
				</div> */}
			</div>
			<div className='border-b w-full border-2 ' />

			<div className='space-y-5 '>
				{/* <Button variant='outline' className='min-w-48 h-10 space-x-2'>
					<Icon icon='tabler:download' width='20' height='20' />
					<span>Download Invoice</span>
				</Button> */}

				<div className='flex flex-col items-start justify-start text-gray-600 '>
					{[
						'Order ID',
						'Service',
						'Description',
						// 'Where',
						'Appointment Day',
						'Duration',
						'Booking Status',
						'Price',
						'Payment Status',
						'Comments',
					].map((item, i) => (
						<div className='grid grid-cols-6 py-1 w-full' key={i}>
							<div className='flex justify-between col-span-2'>
								<p>{item}</p>
								<p>:</p>
							</div>
							<p className='col-span-4 pl-3 md:pl-1 w-full'>
								{i === 0
									? booking_item?._id
									: i === 1
									? booking_item?.service.service_name
									: i === 2
									? booking_item?.service.description
									: i === 3
									? booking_item?.appointment_date.start_time
									: i === 4
									? `${booking_item?.service.duration_minutes} mins`
									: i === 5
									? booking_item?.booking_status
									: i === 6
									? `${booking_item?.service.price.currency.symbol} ${booking_item?.service.price.amount}`
									: i === 7
									? booking_item?.payment_status
									: booking_item?.comments}
							</p>
						</div>
					))}
				</div>
			</div>

			<div className=' flex sm:flex-row space-x-2  sm:space-y-0 sm:space-x-5'>
				<Button variant='redOutline' className='w-28 h-10 lg:w-32'>
					Cancel
				</Button>
				<Button className='w-28 lg:w-32 h-10'>Reschedule</Button>
				{/* <Button variant='suav' className='h-10 w-28 lg:w-32'>
					Pay Now
				</Button> */}
			</div>
		</div>
	);
}

const data = [
	{
		'Order ID': 'ORD12345',
		Service: 'Haircut',
		Description: "Men's haircut with styling",
		Where: 'Downtown Salon',
		'Appointment Day': '2024-08-16',
		Duration: '45 minutes',
		'Booking Status': 'Confirmed',
		Price: '$25.00',
		'Payment Status': 'Paid',
		Comments: 'Customer prefers a quick trim.',
	},
	{
		'Order ID': 'ORD12346',
		Service: 'Massage',
		Description: 'Full body deep tissue massage',
		Where: 'Relaxation Spa',
		'Appointment Day': '2024-08-18',
		Duration: '1 hour',
		'Booking Status': 'Pending',
		Price: '$70.00',
		'Payment Status': 'Pending',
		Comments: 'Please prepare a lavender-scented room.',
	},
	{
		'Order ID': 'ORD12347',
		Service: 'House Cleaning',
		Description: '3-bedroom apartment deep cleaning',
		Where: "Customer's Residence",
		'Appointment Day': '2024-08-20',
		Duration: '3 hours',
		'Booking Status': 'Confirmed',
		Price: '$120.00',
		'Payment Status': 'Paid',
		Comments: 'Focus on the kitchen and bathrooms.',
	},
	{
		'Order ID': 'ORD12348',
		Service: 'Car Repair',
		Description: 'Oil change and tire rotation',
		Where: 'Auto Shop',
		'Appointment Day': '2024-08-22',
		Duration: '1 hour',
		'Booking Status': 'Cancelled',
		Price: '$50.00',
		'Payment Status': 'Refunded',
		Comments: 'Reschedule for next week.',
	},
];
