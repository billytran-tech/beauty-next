'use client';
import React, { useState } from 'react';
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from '@/components/dialog';
import Image from 'next/image';
import { Button } from '../button';
import { Icon } from '@iconify/react';
import DateTimeSelector from './time-selection';
import { createNewBooking } from '@/app/actions';
import { toast } from 'sonner';
import { CircleAlert, Loader } from 'lucide-react';
import Link from 'next/link';

const formatDateParts = (dateString: string) => {
	const date = new Date(dateString);
	const weekday = date
		.toLocaleDateString('en-GB', { weekday: 'short' })
		.toUpperCase();
	const dayMonth = date
		.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
		.toUpperCase();
	return { weekday, dayMonth };
};

export default function BookingData({
	availability,
	service,
}: {
	availability: any;
	service: any;
}) {
	const [selectedDate, setSelectedDate] = useState<string>('');
	const [selectedSlot, setSelectedSlot] = useState();
	const [clientSecret, setClientSecret] = useState<string>('');

	const [content, setContent] = useState<
		'select' | 'confirmed' | 'failed' | 'unavailable' | 'creating'
	>('select');

	const handleBooking = async () => {
		setContent('creating');
		const bookingPayload = {
			service_id: service._id,
			appointment_date: {
				date: selectedDate + 'T' + selectedSlot,
			},
		};
		const result = await createNewBooking(
			service.owner.username,
			bookingPayload
		);
		if (result.error) {
			toast.error(`Error: ${result.status}`, {
				description: JSON.stringify(result.message),
			});
			if (result.status === 409) {
				setContent('unavailable');
			} else {
				setContent('failed');
			}
		} else {
			toast.success(JSON.stringify('Booking Reserved'));
			setContent('confirmed');
			setClientSecret(result.message.client_secret);
		}
	};

	const buttonText = () => {
		switch (content) {
			case 'select':
				return 'Confirm Booking';
			case 'confirmed':
				return 'Continue to Payment';
			// case 'loading':
			case 'failed':
				return 'Try Again';
			default:
				return 'Confirm Booking';
		}
	};

	return (
		<Dialog>
			<DialogTrigger asChild>
				<Button className='w-1/2 space-x-2'>
					<Icon
						className='text-white'
						icon='lucide:calendar'
						width='16'
						height='16'
					/>
					<span>Book</span>
				</Button>
			</DialogTrigger>
			<DialogContent className=' bg-white'>
				{content === 'select' ? (
					<>
						<div className='space-y-2 md:space-y-5'>
							<div className='max-w-80  sm:max-w-[600px] flex gap-5 overflow-x-scroll'>
								{Object.keys(availability).map((date) => {
									const { weekday, dayMonth } = formatDateParts(date);
									return (
										<div
											key={date}
											onClick={() => setSelectedDate(date)}
											className={`cursor-pointer flex items-center justify-center border rounded-xl h-[80px] w-[80px] min-w-[80px] min-h-[80px] ${
												date === selectedDate ? 'bg-[#B5FAFF]' : ''
											}`}
										>
											<div
												key={date}
												className='flex flex-col items-center justify-center space-y-px'
											>
												<p>{weekday}</p>
												<p className='font-bold text-xl'>{dayMonth}</p>
												<p className='text-sm font-medium text-[#C700D0]'>
													{availability[date].length} Slots
												</p>
											</div>
										</div>
									);
								})}
							</div>

							<div>
								<p className='uppercase text-[#C3C6CD]'>available slots</p>
							</div>
							<div className='flex gap-5 flex-wrap md:px-5'>
								{availability[selectedDate]?.map((slot: any, idx: any) => (
									<div
										key={idx}
										className={`cursor-pointer border p-2 rounded-lg ${
											selectedSlot === slot ? 'bg-[#B5FAFF]' : ''
										}`}
										onClick={() => setSelectedSlot(slot)}
									>
										{slot}
									</div>
								))}
							</div>
						</div>
						<div className='w-full gap-5 flex items-center justify-center'>
							<DialogClose asChild>
								<Button type='button' variant='outline'>
									Close
								</Button>
							</DialogClose>
							<Button className='' onClick={handleBooking}>
								{buttonText()}
							</Button>
						</div>
					</>
				) : content === 'confirmed' ? (
					<div className='flex flex-col items-center justify-center'>
						<p className='text-lg font-semibold'>Booking Reserved</p>
						<p>
							Your booking has been temporarily reserved, once you make payment
							your booking will be confirmed and you will receive your booking
							confirmation and invoice via email.
						</p>
						<Button asChild variant='suav' className='w-56'>
							<Link href={`/payment?cs=${clientSecret}`}>
								Continue to Payment
							</Link>
						</Button>
					</div>
				) : content === 'creating' ? (
					<div className='flex items-center justify-center flex-col'>
						<Loader className='h-14 w-14 text-[#00BFCC] animate-spin-slow' />
						<p>Creating your booking</p>
					</div>
				) : content === 'failed' ? (
					<div className='flex items-center justify-center flex-col'>
						<CircleAlert className='h-14 w-14 text-white' fill='#00BFCC' />
						<p>Error Booking With Stylist</p>
						<div className='w-full gap-5 flex items-center justify-center'>
							<DialogClose asChild>
								<Button type='button' variant='outline'>
									Close
								</Button>
							</DialogClose>
							<Button className='' onClick={handleBooking}>
								{buttonText()}
							</Button>
						</div>
					</div>
				) : content === 'unavailable' ? (
					<div className='flex flex-col items-center justify-center'>
						<div className='h-full flex items-center justify-center '>
							<div className=' flex flex-col space-y-4'>
								<Image
									src='/images/unavailable.png'
									width={250}
									height={250}
									alt='Picture of the author'
								/>
							</div>
						</div>
						<p className='font-semibold text-lg md:text-xl'>
							This Stylist is Currently Not Available
						</p>
						<div className='w-full gap-5 flex items-center justify-center'>
							{/* <DialogClose asChild>
								<Button type='button' variant='suav' className='w-56'>
									Continue Exploring
								</Button>
							</DialogClose> */}
							<Button className='w-56' onClick={() => setContent('select')}>
								Select Different Time
							</Button>
						</div>
					</div>
				) : null}

				{/* <div className=''>
					<div className='max-w-80  sm:max-w-[600px] flex gap-5 overflow-x-scroll'>
						{Object.keys(availability).map((date) => {
							const { weekday, dayMonth } = formatDateParts(date);
							return (
								<div
									key={date}
									onClick={() => setSelectedDate(date)}
									className='border h-[80px] w-[80px] min-w-[80px] min-h-[80px] data-[state=active]:bg-[#B5FAFF]'
								>
									<div key={date} className='flex flex-col space-y-2'>
										<p>{weekday}</p>
										<p className='font-bold text-xl'>{dayMonth}</p>
									</div>
								</div>
							);
						})}
					</div>

					<div>
						<p className='uppercase'>available slots</p>
					</div>
					<div className='flex gap-5 flex-wrap'>
						{availability[selectedDate]?.map((slot: any, idx: any) => (
							<div
								className={`border p-2 rounded-lg ${
									selectedSlot === slot ? 'bg-[#B5FAFF]' : ''
								}`}
								onClick={() => setSelectedSlot(slot)}
							>
								{slot}
							</div>
						))}
					</div>
				</div> */}

				{/* <div className='w-full gap-5 flex items-center justify-center'>
					<DialogClose asChild>
						<Button type='button' variant='outline'>
							Close
						</Button>
					</DialogClose>
					<Button className='' onClick={handleBooking}>
						{buttonText()}
					</Button>
				</div> */}
			</DialogContent>
		</Dialog>
	);
}
