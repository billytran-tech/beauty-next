import { Button } from '@/components/button';
import GoogleMaps from '@/components/Map';
import { getServices } from '@/lib/utils';
import { Icon } from '@iconify/react';
import Link from 'next/link';
import { signIn } from 'next-auth/react';

import Image from 'next/image';
import { Key } from 'react';
import ImageSlider from '@/components/image-slider';
import BookButton from '@/components/bookings/book-button';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import SignInFromResultCardButton from './components/booking-card-auth-button';

interface ServiceObject {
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

export default async function Explore() {
	const services = await getServices();
	return (
		<div className='flex w-full md:h-[calc(100vh-100px)]'>
			<div className='w-full lg:w-1/2 lg:border-r h-full lg:pr-5'>
				{/* Search & Filter Controls */}
				<div className='h-28 border border-dashed border-black flex items-center justify-center'>
					<p className='font-xl font-semibold'>Search & Filter Controls</p>
				</div>

				{/* Results */}
				<div className='h-[calc(100%-100px)]  overflow-y-scroll'>
					{services.map((item: ServiceObject, idx: Key | null | undefined) => {
						return <ResultCard key={idx} service={item} />;
					})}
				</div>
			</div>

			{/* Map */}
			<div className='w-1/2 hidden lg:block'>
				<GoogleMaps services={services} />
			</div>
		</div>
	);
}

{
	/* <span className='font-bold text-4xl'>Home/Explore</span> */
}

const ResultCard = async ({ service }: { service: ServiceObject }) => {
	const session = await getServerSession(authOptions);
	return (
		<div className='flex flex-col sm:flex-row py-5 full  sm:space-x-6'>
			{/* Image */}
			{/* <div className='h-52 sm:w-64 md:h-56 md:w-80 md:min-w-80 lg:min-w-none lg:w-1/2w-full max-w-2xl bg-gray-300 rounded-lg overflow-clip'> */}

			<div className='h-52 sm:w-1/2 w-full lg:min-w-52 lg:w-64 xl:w-80 max-w-2xl bg-gray-300 rounded-lg overflow-clip'>
				<ImageSlider images={service.images} />
			</div>

			{/* Details */}
			<div className='flex flex-col justify-between flex-1'>
				<div className='space-y-px py-2 sm:space-y-2 md:space-y-3'>
					{/* Title */}
					<p className='text-lg md:text-xl'>
						<span className='font-bold'>{service.service_name}</span> by{' '}
						<span className='font-bold'>{service.owner.name}</span>
					</p>
					{/* Duration */}
					{/* <p>Duration</p> */}
					<div className='flex justify-between sm:justify-start space-x-6 text-sm sm:text-xs md:text-base lg:text-sm'>
						<p className='flex space-x-2 items-center text-gray-400'>
							<Icon
								className='text-[#00bfcc]'
								icon='svg-spinners:clock'
								width='16'
								height='16'
							/>{' '}
							<span>{service.duration_minutes} mins</span>
						</p>
						<p className='flex space-x-2 items-center text-gray-400'>
							<Icon
								className='text-[#00bfcc]'
								icon='tdesign:location'
								width='16'
								height='16'
							/>{' '}
							<span>
								{service.owner.location.city},{' '}
								{service.owner.location.country.name}
							</span>
						</p>
						{/* <p className='flex space-x-2 items-center text-gray-400'>
							<Icon
								className='text-[#00bfcc]'
								icon='ph:paint-brush'
								width='16'
								height='16'
							/>{' '}
							<span>Special Requests</span>
						</p> */}
					</div>
					{/* Price */}
					<p className='font-bold my-4 tex-lg'>
						{service.price.currency.symbol} {service.price.amount}
					</p>
				</div>
				<div className='flex space-x-4'>
					{session ? (
						<BookButton service={service} />
					) : (
						<SignInFromResultCardButton />
					)}

					<Button className='w-1/2 space-x-2' variant='outline' asChild>
						<Link href={`/stylist/${service.owner.username}`}>
							<Icon
								className='text-[#00bfcc]'
								icon='flowbite:profile-card-outline'
								width='16'
								height='16'
							/>
							<span>View Profile</span>
						</Link>
					</Button>
				</div>
			</div>
		</div>
	);
};
