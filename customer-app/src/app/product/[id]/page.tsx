import { Avatar, AvatarFallback, AvatarImage } from '@/components/avatar';
import { Button } from '@/components/button';
import React from 'react';
import { Icon } from '@iconify/react';
import ImageSlider from '@/components/image-slider';
import ImageGallery from '../components/ImageGallery';
import GoogleMaps from '@/components/Map';

export default async function ProductPage({
	params: { id },
}: {
	params: { id: string };
}) {
	return (
		<div className='flex flex-col w-full h-full px-px space-y-4'>
			<div className='hidden md:flex w-full h-20 border border-[#d5d5d5] bg-[#f7f7f7] rounded-lg p-6 items-center justify-between'>
				<div className='flex space-x-8 items-center text-xl'>
					<p className='text-xl'>
						<span className='font-semibold'>Service Name</span> by Stylist Name
					</p>
					<p className='font-semibold'>$ Price</p>
				</div>
				<Button>Book</Button>
			</div>

			<div className='hidden lg:flex relative w-full h-96 max-h-96 rounded-lg items-center justify-center'>
				<ImageGallery images={images} />
			</div>
			<div className='lg:hidden border border-[#d5d5d5] rounded-xl pb-2'>
				<div className='w-full rounded-xl overflow-hidden lg:hidden'>
					<ImageSlider />
				</div>
				<div className='md:hidden flex justify-between font-semibold text-lg p-2'>
					<p className=''>Service Description</p>
					<p className='text-[#00bfcc]'>$ Price</p>
				</div>
				<div className='md:hidden flex justify-between text-xs px-2 py-px'>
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
						<span>Where</span>
					</p>
					<p className='flex space-x-2'>
						<Icon
							className='text-[#00bfcc]'
							icon='ph:paint-brush'
							width='20'
							height='20'
						/>{' '}
						<span>Special Requests</span>
					</p>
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
								<span>Where</span>
							</p>
							<p className='flex space-x-2'>
								<Icon
									className='text-[#00bfcc]'
									icon='ph:paint-brush'
									width='20'
									height='20'
								/>{' '}
								<span>Special Requests</span>
							</p>
						</div>
					</div>

					<div className='w-full h-fit border rounded-lg p-4 space-y-4'>
						<p className='font-semibold text-lg'>Service Description</p>
						<p>
							Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugit
							perspiciatis, impedit dolorum libero ea molestiae. Maiores, natus
							nisi minus quae doloribus magni ex molestias laborum? Dignissimos
							odio, nesciunt dolorem dolorum, sunt modi aspernatur saepe atque
							quia sed, numquam similique maiores aliquam quas animi minima nisi
							voluptas pariatur! Inventore, voluptates labore!
						</p>
					</div>

					{/* Map & Stylist Card */}
					<div className='w-full flex flex-col space-y-4 md:flex-row md:space-x-4 md:space-y-0'>
						<div className='md:w-1/2 h-96 border rounded-lg flex flex-col space-y-6 justify-center items-center'>
							<Avatar className='h-36 w-36 border border-black'>
								<AvatarImage src='/avatars/02.png' alt='user avatar' />
								<AvatarFallback>TP</AvatarFallback>
							</Avatar>

							<div className='flex flex-col justify-center items-center'>
								<p className='font-semibold text-lg'>Stylist Name</p>
								<p className='text-xs'>Stylist Profession</p>
							</div>

							<Button variant={'outline'}>View Profile</Button>
						</div>

						<div className='h-96 w-full border rounded-lg bg-blue-100'>
							<GoogleMaps />
						</div>
					</div>
				</div>
			</div>

			<div className='md:hidden flex flex-row items-center justify-between sticky bottom-0 h-20 px-8 -pb-4 w-screen -ml-4 mr-px border-t bg-white border-gray-300'>
				<div className='flex flex-col justify-center'>
					<p className='font-semibold text-lg'>$ Price</p>
					<p className='text-gray-500'>Service Name by Stylist Name</p>
				</div>
				<Button>Book</Button>
			</div>
		</div>
	);
}

const images = [
	'https://suavmedia.blob.core.windows.net/suav-media-uploads/650440dda16c0afdb169daff/services/SB2023091512380020aab913Haircut1.jpg',
	'https://suavmedia.blob.core.windows.net/suav-media-uploads/650440dda16c0afdb169daff/services/SB202309151238000a552a5eHaircut2.jpg',
	'https://suavmedia.blob.core.windows.net/suav-media-uploads/650440dda16c0afdb169daff/services/SB20230915123801dcba1e80Haircut3.jpg',
	'https://suavmedia.blob.core.windows.net/suav-media-uploads/650440dda16c0afdb169daff/services/SB2023091512380163c292ceHaircut4.jpg',
	'https://suavmedia.blob.core.windows.net/suav-media-uploads/650440dda16c0afdb169daff/services/SB2023091512380163c292ceHaircut4.jpg',
];
