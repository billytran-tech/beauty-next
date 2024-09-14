import React from 'react';
import { Button } from '@/components/button';
import Image from 'next/image';
import { CirclePlay } from 'lucide-react';
import Link from 'next/link';

export function MerchantHero() {
	return (
		<section className='space-y-4 md:grid md:grid-cols-2 gap-5 md:space-y-0 '>
			{/* H1 Tag */}
			<div className='space-y-4 lg:space-y-6'>
				<h1 className='font-semibold text-xl self-stretch text-[#3b3c4b] sm:text-3xl lg:text-4xl max-w-[500px]'>
					Save Money & time managing your beauty business with Suav
				</h1>

				{/* p Tag */}
				<p className='self-stretch text-[#3b3c4b] sm:text-lg lg:text-xl'>
					<b className='text-[#f971ff]'>Go from 0 to $1.</b> <br />
					Start what you know, see what sticks, and get paid. It&apos;s that
					easy.
				</p>

				<div className='flex flex-col space-y-3 sm:flex-row sm:space-y-0 sm:space-x-4'>
					<Button variant='suav' className='w-full h-12 md:w-56'>
						Get Early Access
					</Button>
					<Button
						variant='outline'
						className='w-full h-12 md:w-56 space-x-2'
						asChild
					>
						<Link
							href='https://www.youtube.com/watch?v=cDDyBVDPwMk'
							target='_blank'
						>
							<CirclePlay /> <span>Meet Your Customer</span>
						</Link>
					</Button>
				</div>
			</div>

			<div className='relative'>
				<Image
					src='/images/stylist1hero.png'
					alt='World Map'
					width={500}
					height={150}
					layout='responsive'
					style={{ objectFit: 'cover' }}
					className='rounded-md'
				/>
			</div>
		</section>
	);
}
