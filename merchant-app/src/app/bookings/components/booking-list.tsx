'use client';
import React from 'react';
import { Icon } from '@iconify/react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/tabs';
import Image from 'next/image';

import { Badge } from '@/components/badge';
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/select';
import { useBooking } from '../../bookings/use-booking';
import { Booking } from './data';

interface BookingListProps {
	items: Booking[];
}

export function BookingList({ items }: BookingListProps) {
	const [booking, setBooking] = useBooking();
	// items.map((item) => console.log(item.merchant.name));
	return (
		// <div className='flex w-full md:h-[calc(100vh-100px)] border border-dashed border-black '>
		<div className='w-full lg:border-r h-full p-5 overflow-scroll space-y-4'>
			<div className='flex justify-between items-center'>
				<h1 className='font-bold text-2xl'>Bookings</h1>

				<Select>
					<SelectTrigger className='w-32 bg-gray-100 h-6 text-gray-400'>
						<SelectValue placeholder='Sort' />
					</SelectTrigger>
					<SelectContent className='bg-white'>
						<SelectItem value='type'>Time</SelectItem>
						<SelectItem value='price'>Price</SelectItem>
						<SelectItem value='service-type'>Service Type</SelectItem>
					</SelectContent>
				</Select>
			</div>

			<Tabs defaultValue='upcoming' className=''>
				<TabsList className='space-x-3'>
					<TabsTrigger
						value='upcoming'
						className='pr-1 px-0 items-start justify-start data-[state=active]:border-b-2 data-[state=active]:border-[#00bfcc] rounded-none data-[state=active]:shadow-none '
					>
						Upcoming Bookings
					</TabsTrigger>
					<TabsTrigger
						value='past'
						className='pr-1 px-0 items-start justify-start data-[state=active]:border-b-2 data-[state=active]:border-[#00bfcc] rounded-none data-[state=active]:shadow-none'
					>
						Past Bookings
					</TabsTrigger>
				</TabsList>

				<TabsContent
					value='upcoming'
					className='space-y-4 h-[calc(100vh-350px)]'
				>
					{items.length > 0 ? (
						items.map((item) => (
							<div
								key={item._id}
								className={
									item._id === booking.selected ? 'bg-gray-200 rounded-2xl' : ''
								}
								onClick={() =>
									setBooking({
										...booking,
										selected: item._id,
									})
								}
							>
								<BookingsCard booking={item} />
							</div>
						))
					) : (
						<div className='h-full flex flex-col items-center justify-center '>
							<div className=' flex flex-col space-y-4 -mt-14'>
								<Image
									src='/images/undraw_date_picker_re_r0p8.png'
									width={250}
									height={250}
									alt='Picture of the author'
								/>
							</div>
							<p className='font-medium text-center'>
								You have no upcoming bookings. <br /> Share your profile and get
								bookings.
							</p>
						</div>
					)}
					{}
				</TabsContent>

				<TabsContent value='past' className='h-[calc(100vh-350px)]'>
					<div className='h-full flex flex-col items-center justify-center '>
						<div className=' flex flex-col space-y-4 -mt-14'>
							<Image
								src='/images/undraw_booking_re_gw4j.png'
								width={250}
								height={250}
								alt='Picture of the author'
							/>
						</div>
						<p className='font-medium text-center'>
							You have no past bookings to view yet. <br /> Share your profile
							and get bookings.
						</p>
					</div>
				</TabsContent>
			</Tabs>

			{/* {items.map((item) => (
				// {console.log(item)}
				<div
					key={item._id}
					className={
						item._id === booking.selected ? 'bg-gray-200 rounded-2xl' : ''
					}
					onClick={() =>
						setBooking({
							...booking,
							selected: item._id,
						})
					}
				>
					<BookingsCard booking={item} />
				</div>
				// <div>hello</div>
			))} */}
			{/* <BookingsCard />
			<BookingsCard />
			<BookingsCard /> */}
		</div>

		// </div>
	);
}

interface BookingProps {
	booking: Booking;
}

function BookingsCard({ booking }: BookingProps) {
	console.log(booking, 'BOOKING');
	const bookingStatusBadgeColor = () => {
		switch (booking.booking_status) {
			case 'confirmed':
				return 'bg-[#DCFFDB] text-[#14AC0F]';
			case 'cancelled':
				return 'bg-[#FFDBDB] text-[#AD0000]';
			case 'pending':
				return 'bg-[#FFF7DB] text-[#B88F00]';
			case 'reschedule_pending':
				return 'bg-[#FFF7DB] text-[#B88F00]';
			case 'rejected':
				return 'bg-[#FFDBDB] text-[#AD0000]';
			case 'completed':
				return 'bg-[#B5FAFF] text-[#00BFCC]';
			case 'in_progress':
				return 'bg-[#B5FAFF] text-[#00BFCC]';
			case 'no show':
				return 'bg-[#B5FAFF] text-[#00BFCC]';
			default:
				break;
		}
	};
	return (
		<div className='flex p-2 full border rounded-2xl space-x-3 xl:space-x-4 items-center hover:bg-gray-200 cursor-pointer'>
			<Avatar className='w-10 h-10 lg:w-12 lg:h-12 border border-black'>
				<AvatarImage
					src={`${booking.merchant.profile_picture_url}`}
					alt='user avatar'
				/>
				<AvatarFallback>{booking.merchant.name[0]}</AvatarFallback>
			</Avatar>

			<div className='flex-1 space-y-px lg:space-y-1'>
				<div className='flex justify-between items-center'>
					<p className='font-semibold text-sm lg:text-base'>
						{booking.merchant.name}
					</p>
					<Badge
						className={`${bookingStatusBadgeColor()} rounded-lg font-normal text-xs`}
					>
						{booking.booking_status}
					</Badge>
				</div>
				<p className='text-xs md:text-sm'>
					You&apos;re booked for{' '}
					<span className='font-semibold'>{booking.service.service_name}</span>{' '}
				</p>
				<div className='flex justify-between'>
					<div className='flex items-center space-x-2 xl:space-x-6 text-gray-400 text-xs sm:text-sm'>
						<p className='flex space-x-px xl:space-x-2 items-center'>
							<Icon
								className='text-[#00bfcc]'
								icon='svg-spinners:clock'
								width='10'
								height='10'
							/>{' '}
							<span>{booking.service.duration_minutes} mins</span>
						</p>
						{/* <p className='flex space-x-px items-center'>
							<Icon
								className='text-[#00bfcc]'
								icon='tdesign:location'
								width='10'
								height='10'
							/>{' '}
							<span>123 Main Rd</span>
						</p> */}
					</div>
					{/* <p className='font-semibold text-sm md:text-base xl:text-lg'>
						{booking.service.price.currency} {booking.service.price.amount}
					</p> */}
					<p className='font-semibold text-sm sm:text-base xl:text-lg'>
						{booking.service.price.currency.symbol}{' '}
						{booking.service.price.amount}
					</p>
				</div>
			</div>
		</div>
	);
}
