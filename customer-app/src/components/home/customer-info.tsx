import React from 'react';
import Image from 'next/image';

export function CustomerInfoSection() {
	return (
		<section className='space-y-4 md:grid md:grid-cols-2 gap-5 md:space-y-0'>
			<div className='space-y-4 lg:space-y-8 min-h-48'>
				<p className='font-semibold text-xl self-stretch text-[#3b3c4b] sm:text-2xl lg:text-3xl max-w-[500px]'>
					<span className='text-[#f971ff]'>Suav</span> is the only marketplace
					focussed entirely on making it easy for you to find the stylists that
					best fit your needs.
				</p>
				<p className='self-stretch  sm:text-lg lg:text-xl'>
					We take the stress out of booking because we understand the value of
					your time. Join Suav and Tap Into Your Beauty.
				</p>
			</div>
			<div className='p-5 bg-[#F2F8FF] rounded-lg text-lg space-y-4'>
				<div className=''>
					<p className='text-center'>
						We are in <b>South Africa</b>, <b>Mozambique</b>, <b>India</b> and{' '}
						<b>Canada</b>.
					</p>
				</div>

				<div className='relative min-h-52'>
					<Image
						src='/images/world2.png'
						alt='World Map'
						// width={500}
						// height={150}
						fill
						style={{ objectFit: 'contain' }}
						className='rounded-md'
					/>
				</div>
			</div>
		</section>
	);
}
