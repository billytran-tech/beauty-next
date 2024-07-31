import React from 'react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/avatar';
import GoogleMaps from '@/components/Map';
import ScrollableContainer from '../components/scroll-container';
export default async function StylistPage({
	params: { id },
}: {
	params: { id: string };
}) {
	return (
		<div className='flex flex-col lg:flex-row lg:space-y-0 space-y-4 md:space-x-6'>
			<div className='lg:w-1/3'>
				<div className='w-full pb-8 border bg-[#f7f7f7] border-[#d5d5d5] rounded-xl px-6 space-y-4'>
					<div
						className={`flex flex-row space-x-2 py-2 rounded-lg items-center`}
					>
						<Avatar className='h-20 w-20'>
							<AvatarImage src='/avatars/02.png' alt='user avatar' />
							<AvatarFallback>TP</AvatarFallback>
						</Avatar>
						<div className=''>
							<p className={'flex font-semibold text-md text-black'}>
								Suav User
							</p>
							<p className='text-sm'>Profession</p>
						</div>
					</div>
					<p className='text-sm text-gray-500'>
						Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolor optio
						deleniti nesciunt! Unde tempora praesentium amet dignissimos
						doloremque animi aliquid earum repudiandae, obcaecati inventore id
						eaque tenetur vero odio. Unde.
					</p>

					<p className='text-sm'>
						<span className='font-semibold'>Location:</span> City, Country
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
					<ScrollableContainer />
				</div>

				<div className='border-b border-[#d5d5d5]' />

				<div className='w-full flex flex-col md:flex-row space-y-4 md:space-x-4 md:space-y-0 items-center'>
					<div className='w-full h-96 border flex flex-col justify-center items-center'>
						Video
					</div>
					<div className='h-96 w-full border rounded-lg bg-blue-100'>
						<GoogleMaps />
					</div>
				</div>
			</div>
		</div>
	);
}
