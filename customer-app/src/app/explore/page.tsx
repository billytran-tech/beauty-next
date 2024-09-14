import { Button } from '@/components/button';
import GoogleMaps from '@/components/Map';
import { Icon } from '@iconify/react';

export default function Explore() {
	return (
		// flex flex-col lg:flex-row lg:space-y-0 space-y-4 md:space-x-6
		<div className='flex w-full md:h-[calc(100vh-100px)]'>
			<div className='w-full lg:w-1/2 lg:border-r h-full lg:pr-5'>
				{/* Search & Filter Controls */}
				<div className='h-28 border border-dashed border-black flex items-center justify-center'>
					<p className='font-xl font-semibold'>Search & Filter Controls</p>
				</div>

				{/* Results */}
				<div className='h-[calc(100%-100px)] border border-dashed border-black overflow-y-scroll'>
					<ResultCard />
					<ResultCard />
					<ResultCard />
					<ResultCard />
					<ResultCard />
					<ResultCard />
					<ResultCard />
					<ResultCard />
					<ResultCard />
					<ResultCard />
					<ResultCard />
				</div>
			</div>

			{/* Map */}
			<div className='w-1/2 hidden lg:block'>
				<GoogleMaps />
			</div>
		</div>
	);
}

{
	/* <span className='font-bold text-4xl'>Home/Explore</span> */
}

const ResultCard = () => {
	return (
		<div className='flex flex-col sm:flex-row py-5 full border border-black border-dashed sm:space-x-6'>
			{/* Image */}
			<div className='h-[200px] sm:w-1/2 w-full max-w-2xl bg-gray-300 rounded-lg'></div>

			{/* Details */}
			<div className='flex flex-col justify-between'>
				<div className='space-y-px py-2 sm:space-y-2 md:space-y-3'>
					{/* Title */}
					<p className='text-lg md:text-xl'>
						<span className='font-bold'>Outcall Wedding Package</span> by{' '}
						<span className='font-bold'>Emmanuel</span>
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
							<span>Duration</span>
						</p>
						<p className='flex space-x-2 items-center text-gray-400'>
							<Icon
								className='text-[#00bfcc]'
								icon='tdesign:location'
								width='16'
								height='16'
							/>{' '}
							<span>Where</span>
						</p>
						<p className='flex space-x-2 items-center text-gray-400'>
							<Icon
								className='text-[#00bfcc]'
								icon='ph:paint-brush'
								width='16'
								height='16'
							/>{' '}
							<span>Special Requests</span>
						</p>
					</div>
					{/* Price */}
					<p className='font-bold my-4 tex-lg'>$ Price</p>
				</div>
				<div className='flex space-x-4'>
					<Button className='w-1/2 space-x-2'>
						<Icon
							className='text-white'
							icon='lucide:calendar'
							width='16'
							height='16'
						/>
						<span>Book</span>
					</Button>
					<Button className='w-1/2 space-x-2' variant='outline'>
						<Icon
							className='text-[#00bfcc]'
							icon='flowbite:profile-card-outline'
							width='16'
							height='16'
						/>
						<span>View Profile</span>
					</Button>
				</div>
			</div>
		</div>
	);
};
