import React, { Suspense } from 'react';
import { Palette } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '../button';
import UserIcon from '/public/images/user-icon.png';

export async function HomeExploreCardsSection() {
	const result = await fetch(`${process.env.API_URL}/merchant`);
	const merchants = await result.json();
	return (
		<section className='space-y-4 lg:space-y-6 gap-5 w-[100vw] xl:-ml-24 2xl:-ml-56'>
			<p className='self-stretch text-[#00a7b2] font-semibold text-lg text-center'>
				Find your perfect match
			</p>
			<p className='font-semibold text-xl self-stretch sm:text-2xl lg:text-3xl text-center'>
				Experience beauty on your terms.
			</p>
			<Suspense>
				<div className='flex overflow-scroll gap-5'>
					{merchants.map((item: any, idx: React.Key | null | undefined) => (
						<StylistCard key={idx} merchant={item} />
					))}
				</div>
			</Suspense>
			{/* <div className='flex items-center justify-center'>
				<Button
					asChild
					variant='suav'
					className='w-full h-12 md:w-56 space-x-2'
				>
					<Link href='/explore'>Explore Stylists</Link>
				</Button>
			</div> */}
		</section>
	);
}

const StylistCard = ({ merchant }: { merchant: any }) => {
	return (
		<Link
			href={`/stylist/${merchant.username}`}
			className='overflow-hidden w-64 h-80 min-w-64  min-h-80 max-w-64 max-h-80 border rounded-2xl box-content flex flex-col justify-center items-center relative'
		>
			<div className='w-full h-full rounded-[20px] absolute top-0 left-0 z-[1] bg-gradient-to-b from-[rgba(78,0,78,0)] via-[rgba(140,0,140,0.06)] to-[#4f004f] shadow-[0px_1px_4px_#00000014] flex flex-col justify-between opacity-100'>
				<div className='text-white w-full p-4 absolute bottom-0 space-y-px'>
					<p className='font-semibold'>{merchant.header_name}</p>
					<p>
						{merchant.location.city}, {merchant.location.country.name}
					</p>
					<p className='flex items-center gap-2'>
						<Palette size={16} /> {merchant.profession}
					</p>
				</div>
			</div>
			<Image
				src={merchant.image_url || UserIcon}
				alt={`discover-${merchant.username}`}
				fill
				style={{ objectFit: 'cover' }}
				// sizes='(width: 1024px) 100vw;'
			/>
		</Link>
	);
};
