import { Icon } from '@iconify/react';
// import CircularProgress from '@/components/circular-progress';
import React from 'react';
import { MultipleLineChart } from '../charts/line-chart';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/avatar';
import { Badge } from '../badge';

export function MerchantSolutions() {
	const createPath = (
		startX: number,
		startY: number,
		endX: number,
		endY: number
	) => {
		let controlX: number, controlY: number;

		if (startY < 200) {
			// Top corners: go across first
			controlX = endX;
			controlY = startY;
		} else if (startY > 200) {
			// Bottom corners: go up first
			controlX = endX;
			controlY = startY;
		} else if (startX < 200) {
			// Left side: go right first
			controlX = endX;
			controlY = startY;
		} else {
			// Right side: go left first
			controlX = endX;
			controlY = startY;
		}

		// return `M${startX},${startY} Q${controlX},${controlY} ${endX},${endY}`;

		return `M${startX},${startY} Q${controlX},${controlY} ${endX},${endY}`;
	};

	const centerX = 200;
	const centerY = 200;
	const offset = 70;

	return (
		<section className='space-y-4 lg:space-y-6 gap-5'>
			<p className='self-stretch text-[#00a7b2] font-semibold text-lg text-center'>
				Take control of your audience and brand
			</p>
			<p className='font-semibold text-xl self-stretch sm:text-2xl lg:text-3xl text-center'>
				Explore solutions catered to your needs{' '}
			</p>
			{/* background: linear-gradient(180deg, #F3EFFF 0%, rgba(208, 192, 255, 0) 100%); */}

			<div className='space-y-4 md:grid md:grid-cols-3 md:space-y-0 md:gap-5 lg:gap-12'>
				<div className='bg-gradient-to-b from-[#f3efff] to-[#F3EFFF] h-full rounded-lg p-4 space-y-6'>
					<div className='space-y-2'>
						<p className='font-semibold text-lg md:text-xl'>Smart Booking</p>
						<p className='text-[#6e7082] text-sm'>
							Accept bookings, chat with your customers, reschedule appointments
							all-in-one place.
						</p>
						<div className='flex space-x-4 bg-white border border-[#00c899] p-5 rounded-b-xl rounded-tr-xl'>
							<div className='rounded-full flex items-center justify-center min-h-12 min-w-12 max-h-12 max-w-12 h-12 w-12 bg-gradient-to-b from-[#b5faff] to-[#00bfcc] text-[#00A7B2]'>
								T
							</div>
							<div className='flex flex-col justify-center'>
								<p className='pb-4'>
									<b>Thuto</b> booked you for locs
								</p>
								<div className='space-y-2'>
									<div className='h-2 bg-gradient-to-r from-[#00becc83] to-transparent' />
									<div className='h-2 bg-gradient-to-r from-[#00becc83] to-transparent w-2/3' />
									<div className='grid grid-cols-2 gap-10 w-1/2'>
										<div className='h-2 bg-gradient-to-r from-[#00becc83] to-transparent' />
										<div className='h-2 bg-gradient-to-r from-[#00becc83] to-transparent' />
									</div>
									<div className='grid grid-cols-2 gap-10 w-1/2'>
										<div className='h-2 bg-gradient-to-r from-[#00becc83] to-transparent' />
										<div className='h-2 bg-gradient-to-r from-[#00becc83] to-transparent' />
									</div>
								</div>
							</div>
						</div>
					</div>
					<div className='space-y-2'>
						<p className='font-semibold text-lg md:text-xl'>
							Connect your favourite apps.
						</p>
						<p className='text-[#6e7082] text-sm'>
							The power of automation is backed into our business model,
							centralizing all of your favorite business applications into one
							place.
						</p>
						<div className='h-40 relative flex items-center justify-center'>
							<svg
								className='absolute inset-0 w-full h-full'
								viewBox='0 0 400 400'
								preserveAspectRatio='none'
							>
								<path
									d={createPath(offset, offset, centerX, centerY)}
									fill='none'
									stroke='#FF4CFFB2'
									strokeWidth='2'
									strokeDasharray='5,5'
								/>
								<path
									d={createPath(400 - offset, offset, centerX, centerY)}
									fill='none'
									stroke='#FF4CFFB2'
									strokeWidth='2'
									strokeDasharray='5,5'
								/>
								<path
									d={createPath(offset, 400 - offset, centerX, centerY)}
									fill='none'
									stroke='#FF4CFFB2'
									strokeWidth='2'
									strokeDasharray='5,5'
								/>
								<path
									d={createPath(400 - offset, 400 - offset, centerX, centerY)}
									fill='none'
									stroke='#FF4CFFB2'
									strokeWidth='2'
									strokeDasharray='5,5'
								/>
							</svg>

							<div className='rounded-full bg-white h-6 w-6 absolute top-5 left-5'>
								<Icon icon='logos:google-calendar' height='24' width='24' />
							</div>
							<div className='rounded-full bg-white h-6 w-6 absolute top-5 right-5'>
								<Icon icon='skill-icons:instagram' height='24' width='24' />
							</div>
							<div className='rounded-full bg-white h-6 w-6 absolute bottom-5 left-5'>
								<Icon icon='logos:whatsapp-icon' height='24' width='24' />
							</div>
							<div className='rounded-full bg-white h-6 w-6 absolute bottom-5 right-5'>
								<Icon icon='simple-icons:quickbooks' height='24' width='24' />
							</div>
							<div className='rounded-full h-12 w-12 bg-gradient-to-b from-[#f79eff] to-[#87008a]' />
							<div className='absolute rounded-full h-12 w-12 bg-gradient-to-b from-[#f79eff] to-[#87008a]' />
						</div>
					</div>
				</div>

				<div className='space-y-4 lg:space-y-6 '>
					<div className='bg-[#f3efff] rounded-lg p-4 space-y-2'>
						<p className='font-semibold text-lg md:text-xl'>
							Maximize your professional impact.
						</p>
						<p className='text-[#6e7082] text-sm'>
							Let the right people know you’re open to work. Meet your customers
							where they are. Use your Suav profile as your business card to get
							clients.{' '}
						</p>
						<div className='bg-white border border-[#d95aff] rounded-xl p-4 flex items-center space-x-4'>
							<CircularProgress />
							<p>
								325 profile <b>views</b> this week
							</p>
						</div>
					</div>
					<div className='bg-[#f3efff] rounded-lg p-4 space-y-2'>
						<p className='font-semibold text-lg md:text-xl'>
							Track your business performance.
						</p>
						<div className='flex space-x-1'>
							<span className='bg-[#e9fcd4] rounded-full flex items-center justify-center p-px text-[#14ac0f] h-6 w-6'>
								<Icon icon='uil:arrow-growth' height='16' width='16' />
							</span>
							<p>
								<b>+21.6%</b>increase in sales from last month
							</p>
						</div>

						<div className='bg-white border border-[#d95aff] rounded-xl min-h-32'>
							<MultipleLineChart />
							{/* <div className='flex flex-col items-center justify-center'>
								<div className='flex space-x-2 items-center justify-center'>
									<div className='h-3 w-3 rounded-full bg-[#00bfcc]' />
									<p>This Month</p>
								</div>
								<div className='flex space-x-2 items-center justify-center'>
									<div className='h-3 w-3 rounded-full bg-[#f73aff]' />
									<p>Last Month</p>
								</div>
							</div> */}
						</div>
					</div>
				</div>

				<div className='h-full'>
					<div className='bg-[#f3efff] p-4 space-y-4 rounded-lg'>
						<div className='space-y-2'>
							<p className='font-semibold text-lg md:text-xl'>
								Secure Payments.
							</p>
							<p className='text-[#6e7082] text-sm'>
								Receive payouts directly to your bank account. Reduce admin work
								and make managing money a breeze.
							</p>
							<div className='bg-white border border-[#d95aff] rounded-xl p-4 space-y-2'>
								<BookingsCard booking={StaticBookingCardData[0]} />
								<BookingsCard booking={StaticBookingCardData[1]} />
								<BookingsCard booking={StaticBookingCardData[2]} />
							</div>
						</div>
						<div className='space-y-2 bg-white border border-[#d95aff] p-4 rounded-xl'>
							<p className='font-semibold text-xl'>Instant Payouts</p>
							<div className='flex items-center justify-center'>
								<Icon
									icon='bxs:badge-check'
									height='26'
									width='26'
									className='text-[#00bfcc]'
									fill='#00bfcc'
								/>
							</div>
							<p>
								You requested a payout of{' '}
								<b className='text-[#6d016f]'>$9,268.32</b>
							</p>
							<div className='bg-[#f5e7ff] h-12 text-[#6d016f] font-semibold flex items-center justify-center rounded-md'>
								Withdraw
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

function CircularProgress() {
	const size = 80;
	const strokeWidth = 12;
	const progress = 75;
	const radius = (size - strokeWidth) / 2;
	const circumference = radius * 2 * Math.PI;

	const offset = circumference - (progress / 100) * circumference;
	// const innerOffset = circumference;

	return (
		<div className='relative inline-flex items-center justify-center border-8 rounded-full border-[#eef0fa]'>
			<svg width={size} height={size} className='transform'>
				<defs>
					<linearGradient
						id='progressGradient'
						x1='0%'
						y1='0%'
						x2='100%'
						y2='0%'
					>
						<stop offset='0%' stopColor='#ff4bff' /> {/* End color */}
						<stop offset='50%' stopColor='#7d40ff' /> {/* Mid color */}
						<stop offset='100%' stopColor='#00bfcc' /> {/* Start color */}
					</linearGradient>
				</defs>
				<circle
					cx={size / 2}
					cy={size / 2}
					r={radius}
					stroke='white'
					strokeWidth={strokeWidth}
					fill='none'
				/>
				<circle
					cx={size / 2}
					cy={size / 2}
					r={radius}
					stroke='url(#progressGradient)' // Reference the gradient here
					strokeWidth={strokeWidth}
					strokeDasharray={circumference}
					strokeDashoffset={offset}
					fill='none'
					strokeLinecap='round'
					className='transition-all duration-500 ease-in-out'
				/>
			</svg>

			<div className='absolute h-[80%] w-[80%] rounded-full text-xs font-semibold text-[#14ac0f] border-8 border-[#eef0fa] flex items-center justify-center'>
				{Math.round(progress)}%
				<Icon icon='uil:arrow-growth' height='16' width='16' />
			</div>
		</div>
	);
}

interface StaticBookingInterface {
	name: string;
	item: string;
	status: number;
	price: string;
	payment_message: number;
	time: number;
}

const StaticBookingCardData = [
	{
		name: 'Amanda',
		item: 'Nails',
		time: 3,
		price: 'R200',
		status: 1,
		payment_message: 1,
	},
	{
		name: 'Thuto',
		item: 'Wig Installation',
		price: 'R1500',
		time: 1,
		payment_message: 2,
		status: 2,
	},
	{
		name: 'Mihlali',
		item: 'Wedding Makeup',
		status: 3,
		payment_message: 2,
		time: 1,
		price: 'R2500',
	},
];
// interface BookingListProps {
// 	items: StaticBookingInterfaceBooking[];
// }

interface BookingProps {
	booking: StaticBookingInterface;
}

function BookingsCard({ booking }: BookingProps) {
	// console.log(booking, 'BOOKING');
	return (
		<div
			className={`flex p-2 full border rounded-2xl space-x-1 items-center cursor-pointer ${
				booking.status === 1 ? 'bg-gray-200' : ''
			}`}
		>
			<Avatar className='w-10 h-10 sm:w-12 sm:h-12 border border-black'>
				<AvatarImage src='/images/imae1.png' alt='user avatar' />
				<AvatarFallback>{booking.name[0]}</AvatarFallback>
			</Avatar>

			<div className='flex-1 space-y-px '>
				<div className='flex justify-between items-center'>
					<p className='font-semibold text-sm sm:text-base'>{booking.name}</p>
					<Badge
						className={` rounded-md font-normal text-xs ${
							booking.status === 1
								? 'bg-[#ffdbdb] text-[#b80000]'
								: booking.status === 2
								? 'bg-[#fff7db] text-[#b88f00]'
								: booking.status === 3
								? 'bg-[#e9fcd4] text-[#14ac0f]'
								: null
						}`}
					>
						{booking.status === 1
							? 'Cancelled'
							: booking.status === 2
							? 'Pending'
							: booking.status === 3
							? 'Paid'
							: ''}
					</Badge>
				</div>
				<p className='text-xs '>
					You&apos;re booked for{' '}
					<span className='font-bold'>{booking.item}</span>{' '}
				</p>
				<div className='flex justify-between'>
					<div className='flex items-center space-x-2  text-gray-400 text-xs'>
						<p className='flex space-x-px  items-center'>
							<Icon
								className='text-[#00bfcc]'
								icon='svg-spinners:clock'
								width='10'
								height='10'
							/>{' '}
							<span>{booking.time} hrs</span>
						</p>
						<p className='flex space-x-px items-center'>
							<Icon
								className='text-[#00bfcc]'
								icon='tdesign:location'
								width='10'
								height='10'
							/>{' '}
							<span>House Call</span>
						</p>
					</div>
					<p
						className={`font-semibold text-sm sm:text-base ${
							booking.status === 1 ? 'decoration-2 line-through' : ''
						}`}
					>
						{booking.price}
					</p>
				</div>
			</div>
		</div>
	);
}
