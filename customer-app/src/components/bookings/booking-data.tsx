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
	// console.log('a');

	const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
	// const [messageTitle, setMessageTitle] = useState<string>('');
	// const [messageBody, setMessageBody] = useState<string>('');
	console.log('AVAILABILITY:\n', availability);

	const handleBooking = async () => {
		setIsSubmitting(true);
		// setContent
		const bookingPayload = {
			service_id: service._id,
			appointment_date: {
				date: selectedDate + 'T' + selectedSlot,
			},
		};
		// console.log('BOOKING PAYLOAD\n', bookingPayload);
		const result = await createNewBooking(
			service.owner.username,
			bookingPayload
		);
		if (result.error) {
			toast.error(`Error: ${result.status}`, {
				description: JSON.stringify(result.message),
			});
			setIsSubmitting(false);
		} else {
			toast.success(JSON.stringify('Booking Reserved'));
			console.log('RAW MESSAGE:\n', result.message);
			console.log('STRINGIFIED MESSAGE: \n', JSON.stringify(result.message));
			setIsSubmitting(false);
			setContent('confirmed');
			setClientSecret(result.message.client_secret);
		}
		// console.log('SELECTED_DATE: ', selectedDate);
		// console.log('SELECTED_SLOT: ', selectedSlot);
		// console.log('SERVICE_ID: ', service._id);
	};

	// const handlePayment = () => {
	// 	const line_items = [
	// 		{'price_data': {
	// 			'currency':
	// 			'product_data': {
	// 				'name':
	// 				'description':
	// 				'images':

	// 			},
	// 			'unit_amount':
	// 		},
	// 	'quantity': 1
	// }
	// 	]
	// }
	// const buttonStyling = () => {
	// 	switch (content) {
	// 		case 'select':
	// 			return 'Confirm Booking';
	// 		case 'confirmed':
	// 			return 'Continue to Payment';
	// 		case 'loading':
	// 		case 'failed':
	// 		case 'unavailable':
	// 		case 'creating':
	// 		default:
	// 			return 'Confirm Booking';
	// }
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

	const buttonAction = () => {
		switch (content) {
			case 'select':
				return handleBooking;
			// case 'confirmed':
			// 	return handlePayment;
			// case 'loading':
			default:
				return;
		}
	};

	const buttonStyling = () => {
		if (content === 'creating' || 'failed' || 'unavailable' || 'loading') {
			return 'hidden';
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
				{/* <DateTimeSelector availability={availability} service_id={service._id}/> */}
				{content === 'select' ? (
					<div className=''>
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
											className='flex flex-col items-center justify-center space-y-2'
										>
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
				) : content === 'confirmed' ? (
					<div className='flex flex-col items-center justify-center'>
						<p className='text-lg font-semibold'>Booking Reserved</p>
						<p>
							Your booking has been temporarily reserved, once you make payment
							your booking will be confirmed and you will receive your booking
							confirmation and invoice via email.
						</p>
						<Button asChild>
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
			</DialogContent>
		</Dialog>
	);
}
