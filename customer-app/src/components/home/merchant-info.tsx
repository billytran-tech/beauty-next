import React from 'react';
import Image from 'next/image';

export function MerchantInfoSection() {
	return (
		<section className='space-y-4 md:grid md:grid-cols-2 gap-5 md:space-y-0'>
			<div className='space-y-4'>
				<p className='font-semibold text-xl self-stretch text-[#3b3c4b] sm:text-2xl lg:text-3xl max-w-[500px]'>
					If you&apos;re a{' '}
					<span className='text-[#f971ff]'>beauty professional</span> having
					trouble finding customers for your beauty business, let&apos;s work
					together.
				</p>
				<p className='self-stretch  sm:text-lg lg:text-xl'>
					Having an online presence matters because i&apos;s good for exposure
					and drives more sales. <b className='text-[#f971ff]'>Suav</b> was
					built to help you do exactly that. Connect with clients & manage your
					entire business all-in-one place.
				</p>
			</div>
			<div className='p-5 bg-[#F2F8FF] rounded-lg text-lg space-y-4'>
				<div className=''>
					<p className='text-center'>
						We are building from <b>South Africa</b>, <b>Mozambique</b>,{' '}
						<b>India</b> and <b>Canada</b>.
					</p>
				</div>

				<div className='relative'>
					<Image
						src='/images/world2.png'
						alt='World Map'
						width={500}
						height={150}
						layout='responsive'
						style={{ objectFit: 'cover' }}
						className='rounded-md'
					/>
				</div>
			</div>
		</section>
	);
}
