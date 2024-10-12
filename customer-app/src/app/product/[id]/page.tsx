import { Avatar, AvatarFallback, AvatarImage } from '@/components/avatar';
import { Button } from '@/components/button';
import React from 'react';
import { Icon } from '@iconify/react';
import ImageSlider from '@/components/image-slider';
import ImageGallery from '../components/ImageGallery';
import GoogleMaps from '@/components/Map';
import ProfileGoogleMaps from '@/components/MapStatic';
import Link from 'next/link';
import BookButton from '@/components/bookings/book-button';
import { notFound } from 'next/navigation';

interface Service {
	_id: string;
	service_name: string;
	duration_minutes: number;
	out_call: boolean;
	description: string;
	owner: {
		username: string;
		name: string;
		profile_picture_url: string | undefined;
		profession: string;
		location: {
			country: {
				name: string;
				code: string;
				dialing_code: string;
				currency: {
					code: string;
					symbol: string;
					name: string;
				};
			};
			city: string;
			street_address: string;
			coordinates?: {
				longitude: number;
				latitude: number;
			};
		};
	};
	images: string[];
	price: {
		amount: string;
		currency: {
			code: string;
			symbol: string;
			name: string;
		};
	};
}

export default async function ProductPage({
	params: { id },
}: {
	params: { id: string };
}) {
	const response = await fetch(`${process.env.API_URL}/services/get/${id}`);
	if (!response.ok) {
		notFound();
	}
	const product = await response.json();

	return (
		<div className='flex flex-col w-full h-full px-px space-y-4 xl:px-24 2xl:px-56'>
			<div className='hidden md:flex w-full h-20 border border-[#d5d5d5] bg-[#f7f7f7] rounded-lg p-6 items-center justify-between'>
				<div className='flex space-x-8 items-center text-xl'>
					<p className='text-xl'>
						<span className='font-semibold'>{product.service_name}</span> by{' '}
						{product.owner.name}
					</p>
					<p className='font-semibold'>
						{product.price.currency.symbol} {product.price.amount}
					</p>
				</div>
				<div className='flex w-64 justify-end'>
					<BookButton service={product} />
				</div>
			</div>

			<div className='hidden lg:flex relative w-full h-96 max-h-96 rounded-lg items-center justify-center'>
				<ImageGallery images={product.images} />
			</div>
			<div className='lg:hidden border border-[#d5d5d5] rounded-xl pb-2'>
				<div className='w-full rounded-xl overflow-hidden lg:hidden'>
					<ImageSlider images={product.images} />
				</div>
				<div className='md:hidden flex justify-between font-semibold text-lg p-2'>
					<p className=''>{product.service_name}</p>
					<p className='text-[#00bfcc]'>
						{product.price.currency.symbol} {product.price.amount}
					</p>
				</div>
				<div className='md:hidden flex justify-between text-xs px-2 py-px'>
					<p className='flex space-x-2'>
						<Icon
							className='text-[#00bfcc]'
							icon='svg-spinners:clock'
							width='20'
							height='20'
						/>{' '}
						<span>{product.duration_minutes} mins</span>
					</p>
					<p className='flex space-x-2'>
						<Icon
							className='text-[#00bfcc]'
							icon='tdesign:location'
							width='20'
							height='20'
						/>{' '}
						<span>
							{product.owner.location.city},{' '}
							{product.owner.location.country.name}
						</span>
					</p>
					{/* <p className='flex space-x-2'>
						<Icon
							className='text-[#00bfcc]'
							icon='ph:paint-brush'
							width='20'
							height='20'
						/>{' '}
						<span>Special Requests</span>
					</p> */}
				</div>
			</div>

			<div className='flex flex-col-reverse space-y-4 lg:flex-row lg:space-x-5'>
				<div className='lg:w-2/5 border rounded-lg h-60 p-4 space-y-6 mt-4'>
					<p className='font-semibold text-lg'>No Reviews Yet</p>
					<p>
						Once this service has been booked, you will be able to leave a
						review. Other reviews will also be available when other clients have
						booked and reviewed this service.
					</p>
				</div>

				<div className='w-full space-y-6'>
					<div className='hidden md:flex flex-col w-full h-28 border rounded-lg p-6 space-y-4'>
						<p className='font-semibold text-lg'>Features</p>
						<div className='flex justify-between'>
							<p className='flex space-x-2'>
								<Icon
									className='text-[#00bfcc]'
									icon='svg-spinners:clock'
									width='20'
									height='20'
								/>{' '}
								<span>Duration</span>
							</p>
							<p className='flex space-x-2'>
								<Icon
									className='text-[#00bfcc]'
									icon='tdesign:location'
									width='20'
									height='20'
								/>{' '}
								<span>
									{product.owner.location.city},{' '}
									{product.owner.location.country.name}
								</span>
							</p>
							{/* <p className='flex space-x-2'>
								<Icon
									className='text-[#00bfcc]'
									icon='ph:paint-brush'
									width='20'
									height='20'
								/>{' '}
								<span>Special Requests</span>
							</p> */}
						</div>
					</div>

					<div className='w-full h-fit border rounded-lg p-4 space-y-4'>
						<p className='font-semibold text-lg'>Service Description</p>
						<p>{product.description}</p>
					</div>

					{/* Map & Stylist Card */}
					<div className='w-full flex flex-col space-y-4 md:flex-row md:space-x-4 md:space-y-0'>
						<div className='md:w-1/2 h-96 border rounded-lg flex flex-col space-y-6 justify-center items-center'>
							<Avatar className='h-36 w-36 border border-black'>
								<AvatarImage
									src={product.owner.profile_picture_url}
									alt='user avatar'
								/>
								<AvatarFallback>{product.owner.name.charAt(0)}</AvatarFallback>
							</Avatar>

							<div className='flex flex-col justify-center items-center'>
								<p className='font-semibold text-lg'>{product.owner.name}</p>
								<p className='text-xs'>{product.owner.profession}</p>
							</div>

							<Button variant={'outline'} asChild>
								<Link href={`/stylist/${product.owner.username}`}>
									View Profile
								</Link>
							</Button>
						</div>

						<div className='h-96 w-full border rounded-lg bg-blue-100'>
							<ProfileGoogleMaps
								location={
									product.owner.location.coordinates
										? product.owner.location.coordinates
										: { latitude: 0, longitude: 0 }
								}
							/>
						</div>
					</div>
				</div>
			</div>

			<div className='md:hidden flex flex-row items-center justify-between sticky bottom-0 h-20 px-8 -pb-4 w-screen -ml-4 mr-px border-t bg-white border-gray-300'>
				<div className='flex flex-col justify-center'>
					<p className='font-semibold text-lg'>
						{product.price.currency.symbol} {product.price.amount}
					</p>
					<p className='text-gray-500'>
						{product.service_name} by {product.owner.name}
					</p>
				</div>
				<BookButton service={product} />
			</div>
		</div>
	);
}
