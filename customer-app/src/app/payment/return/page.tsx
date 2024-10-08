'use client';
import { CircleCheckIcon } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { getPaymentSession } from '@/app/actions';
import { Button } from '@/components/button';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';

//localhost:3000/return?session_id=cs_test_a1sDU6G4roOVBWNI0nmjFSML51s2Z7v19x0QBalWNIMXLiOw9YLYFcTg20

export default function ReturnPage() {
	const searchParams = useSearchParams();
	const [status, setStatus] = useState('loading');
	const session_id = searchParams.get('session_id');
	const [customerEmail, setCustomerEmail] = useState<string>('');
	const router = useRouter();

	useEffect(() => {
		async function fetchData() {
			if (!session_id) {
				setStatus('');
				return;
			}

			try {
				const result = await getPaymentSession(session_id);
				// if (!response.ok) {
				// console.log('RESULT', result);
				// 	throw new Error('Network response was not ok');
				// }
				// const result = await response.json();
				setStatus(result.status);
				setCustomerEmail(result.customer_email);
			} catch (err) {
				console.error('Error Fetching Data');
			}
		}
		fetchData();
	}, [session_id]);

	if (status === 'open') {
		router.push('/bookings');
	}
	if (status === 'complete') {
		return (
			<section
				id='success'
				className='flex min-h-[95dvh] flex-col items-center justify-center bg-background px-4 py-12 sm:px-6 lg:px-8'
			>
				<div className='mx-auto max-w-md text-center'>
					<CircleCheckIcon className='mx-auto h-16 w-16 text-[#00BFCC]' />
					<h1 className='mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl'>
						Payment Successful!
					</h1>
					<p>
						We will send an email to you at{' '}
						<span className='font-medium underline'>{customerEmail}</span>
					</p>
					<p className='mt-4 text-muted-foreground'>
						Thank you for your payment. We appreciate your business.
					</p>
					<Button className='w-56 mt-5' asChild>
						<Link href='/bookings'>Bookings</Link>
					</Button>
				</div>
			</section>
		);
	}
	if (status === 'loading') {
		return (
			<section className='flex min-h-[95dvh] flex-col items-center justify-center bg-background px-4 py-12 sm:px-6 lg:px-8'>
				<div className='flex items-center justify-center flex-col space-y-4'>
					{/* <div className='rounded-full h-16 w-16 bg-gray-100 animate-pulse' /> */}
					<div className='rounded-xl h-16 w-80 bg-gray-200 animate-pulse' />
					{/* <p className='mt-4 text-muted-foreground'>No Payment Data Found</p> */}
					<div className='rounded-xl w-56 h-16 bg-gray-200 animate-pulse' />
				</div>
			</section>
		);
	}
	return (
		<section className='flex min-h-[95dvh] flex-col items-center justify-center bg-background px-4 py-12 sm:px-6 lg:px-8'>
			<div className='mx-auto max-w-md text-center'>
				{/* <CircleCheckIcon className='mx-auto h-16 w-16 text-[#00BFCC]' /> */}
				<h1 className='mt-4 text-xl font-bold tracking-tight text-foreground sm:text-4xl'>
					No Payment Data Found
				</h1>
				{/* <p className='mt-4 text-muted-foreground'>No Payment Data Found</p> */}
				<Button className='w-56 mt-5' asChild>
					<Link href='/bookings'>Bookings</Link>
				</Button>
			</div>
		</section>
	);
}
