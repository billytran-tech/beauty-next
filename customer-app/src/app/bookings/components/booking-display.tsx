'use client';
import React from 'react';
import { Icon } from '@iconify/react';
import { Button } from '@/components/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/avatar';
import { Booking } from './data';
import { CancelBookingButton } from './cancel-booking-button';
import { RescheduleBookingButton } from './reschedule-booking-button';
import { useBooking } from '../use-booking';
import { CreateCheckoutSession } from '../data/actions';
import { useRouter } from 'next/navigation';
import { ChevronLeft } from 'lucide-react';

interface BookingDisplayProps {
	bookings: Booking[];
}
export function BookingsDisplay({ bookings }: BookingDisplayProps) {
	const [booking, setBooking] = useBooking();
	const router = useRouter();

	const booking_item =
		bookings.find((item) => item._id === booking.selected) || null;
	// console.log(item);

	const handlePayment = async () => {
		if (!booking_item) {
			return;
		}
		const client_secret = await CreateCheckoutSession(booking_item._id);
		router.push(`/payment?cs=${client_secret}`);
	};
	return (
		<div className='flex h-full w-full flex-col bg-gray-100 px-2 md:px-6 space-y-6 py-6'>
			<div className='flex flex-col space-y-4 md:space-y-0 w-full md:flex-row justify-between'>
				<div className='flex space-x-4'>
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

				<div className='flex space-x-5'>
					<Button variant='outline' className='space-x-2 min-w-36 px-2'>
						<Icon
							className='text-[#00bfcc]'
							icon='carbon:user-profile-alt'
							width='20'
							height='20'
						/>
						<span>View Profile</span>
					</Button>
					<Button className='min-w-36 space-x-2'>
						<Icon
							className='text-white'
							icon='fluent:chat-multiple-28-regular'
							width='20'
							height='20'
						/>
						<span>Chat</span>
					</Button>
				</div>
			</div>
			<div className='border-b w-full' />

			<div className='space-y-5'>
				<Button variant='outline' className='min-w-48 space-x-2'>
					<Icon icon='tabler:download' width='20' height='20' />
					<span>Download Invoice</span>
				</Button>

				<div className='flex flex-col items-start justify-start text-gray-600'>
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
						<div className='flex w-full py-2' key={i}>
							<span className='w-[35%]'>{item}</span>
							<span>:</span>
							<p className='pl-6 '>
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
			<div className='flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-5 w-full md:w-2/3 md:space-x-8'>
				{booking_item?.booking_status === 'cancelled' ||
				booking_item?.booking_status === 'completed' ||
				booking_item?.booking_status === 'rejected' ? (
					<Button variant='redOutline' disabled className='w-56 sm:w-48'>
						Cancel
					</Button>
				) : (
					<CancelBookingButton booking_id={booking_item?._id} />
				)}
				<RescheduleBookingButton />

				{booking_item?.payment_status === 'pending' ||
				booking_item?.payment_status === 'failed' ? (
					<Button
						onClick={handlePayment}
						variant='suav'
						className='w-56 sm:w-48'
					>
						Pay Now
					</Button>
				) : null}
				{/* <Button onClick={handlePayment} variant='suav' className='w-56 sm:w-48'>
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
