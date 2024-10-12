import React from 'react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/avatar';
import ProfileGoogleMaps from '@/components/MapStatic';
import ScrollableContainer from '../components/scroll-container';
import { getMerchantByUsername } from '@/lib/utils';
import { notFound } from 'next/navigation';
interface Currency {
	code: string;
	symbol: string;
	name: string;
}

interface Coordinates {
	longitude: number;
	latitude: number;
}

interface Country {
	name: string;
	code: string;
	dialing_code: string;
	currency: Currency;
}

interface Location {
	country: Country;
	city: string;
	street_address: string;
	coordinates: Coordinates;
}

interface Profile {
	name: string;
	profession: string;
	location: Location;
	profile_picture_url: string;
	intro_video_url: string | null;
	bio: string;
}

interface Price {
	amount: string;
	currency: Currency;
}

interface Service {
	_id: string;
	service_name: string;
	duration_minutes: number;
	out_call: boolean;
	images: string[];
	price: Price;
}

interface MerchantProfile {
	username: string;
	name: string;
	profile: Profile;
	services: Service[];
}

export default async function StylistPage({
	params: { id },
}: {
	params: { id: string };
}) {
	const response = await fetch(
		`${process.env.API_URL}/merchant/username/${id}`
	);
	if (!response.ok) {
		notFound();
	}
	const merchant = await response.json();

	return (
		<div className='flex flex-col lg:flex-row lg:space-y-0 space-y-4 md:space-x-6 xl:px-24 2xl:px-56'>
			<div className='lg:w-1/3'>
				<div className='w-full pb-8 border bg-[#f7f7f7] border-[#d5d5d5] rounded-xl px-6 space-y-4'>
					<div
						className={`flex flex-row space-x-2 py-2 rounded-lg items-center`}
					>
						<Avatar className='h-20 w-20'>
							<AvatarImage
								src={merchant.profile.profile_picture_url}
								alt='user avatar'
							/>
							<AvatarFallback>{merchant.name.charAt(0)}</AvatarFallback>
						</Avatar>
						<div className=''>
							<p className={'flex font-semibold text-md text-black'}>
								{merchant.name}
							</p>
							<p className='text-sm'>{merchant.profile.profession}</p>
						</div>
					</div>
					<p className='text-sm text-gray-500'>{merchant.profile.bio}</p>

					<p className='text-sm'>
						<span className='font-semibold'>Location:</span>{' '}
						{merchant.profile.location.city},{' '}
						{merchant.profile.location.country.name}
					</p>
				</div>
				<div className='hidden lg:block border rounded-lg h-60 p-4 space-y-6 mt-4'>
					<p className='font-semibold text-lg'>No Reviews Yet</p>
					<p>
						Once this service has been booked, you will be able to leave a
						review. Other reviews will also be available when other clients have
						booked and reviewed this service.
					</p>
				</div>
			</div>

			<div className='w-full lg:w-2/3 space-y-12'>
				<div className='flex flex-col justify-start items-center w-full overflow-hidden'>
					<ScrollableContainer products={merchant.services} />
				</div>

				<div className='border-b border-[#d5d5d5]' />

				<div className='w-full flex flex-col md:flex-row space-y-4 md:space-x-4 md:space-y-0 items-center'>
					<div className='w-full h-96 border flex flex-col justify-center items-center'>
						Video
					</div>
					<div className='h-96 w-full border rounded-lg bg-blue-100'>
						<ProfileGoogleMaps
							location={merchant.profile.location.coordinates}
						/>
					</div>
				</div>
			</div>
		</div>
	);
}
