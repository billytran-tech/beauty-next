import Link from 'next/link';
import React from 'react';
import Image from 'next/image';

export function JoinSuavSection() {
	return (
		<section>
			<div className='grid md:grid-cols-2 place-items-center md:gap-10'>
				<p className='font-semibold text-xl self-stretch text-[#3b3c4b] sm:text-2xl lg:text-3xl flex items-center justify-center text-center'>
					Thinking about becoming a stylist?
				</p>
				<div className='bg-[#F1EBFF] flex flex-col items-center justify-center text-center h-36 rounded-xl p-5'>
					<p className='font-semibold text-xl sm:text-2xl lg:text-3xl'>100+</p>
					<p>
						and counting is the number of stylists working with Suav Beauty.
					</p>
				</div>
			</div>
			<div className=''>
				{/* left side */}
				<div className='relative rounded-xl overflow-clip'>
					<Image
						src='/images/joinusimage.png' // Replace with your image path
						alt='World Map'
						height={400}
						width={200}
						style={{
							objectFit: 'cover',
						}}
						layout='responsive'
					/>
				</div>
				{/* right side */}
				<div className='h-60 flex flex-col items-center justify-center space-y-4 bg-gradient-to-r from-[#ffecec] to-[#ffe9d4] -mt-3 rounded-b-xl'>
					<p className='font-semibold text-xl self-stretch text-[#3b3c4b] sm:text-2xl lg:text-3xl flex items-center justify-center text-center'>
						Join Suav and take advantage all of the perks that comes with it
					</p>

					<button className='bg-[#371a4d] text-white p-3 rounded-lg'>
						Become a stylist
					</button>
				</div>
			</div>
		</section>
	);
}
