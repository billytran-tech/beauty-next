import Link from 'next/link';
import React from 'react';
import Image from 'next/image';
import styles from './join-suav.module.css';

export function JoinSuavSection() {
	return (
		<section className='space-y-6 flex flex-col items-center justify-center'>
			<div className='grid sm:grid-cols-2 place-items-center space-y-6 sm:space-y-0 sm:gap-10 sm:max-w-[960px]'>
				<p className='font-semibold text-xl self-stretch text-[#3b3c4b] sm:text-2xl lg:text-3xl flex items-center justify-center text-center'>
					Thinking about becoming a stylist?
				</p>
				<div className='bg-[#F1EBFF] text-center sm:h-36 rounded-xl p-5 sm:rounded-3xl'>
					<p className={styles.gradientText}>100+</p>
					<p>
						and counting is the number of stylists working with Suav Beauty.
					</p>
				</div>
			</div>
			<div className='sm:grid grid-cols-5 sm:max-w-[1024px]'>
				{/* left side */}
				<div className='relative rounded-xl overflow-clip sm:max-h-60 sm:-mr-5 col-span-2 sm:rounded-none sm:rounded-l-3xl'>
					<Image
						src='/images/joinusimage.png'
						height={0}
						width={0}
						style={{
							objectFit: 'cover',
							width: '60%',
							height: '100%',
						}}
						layout='responsive'
						quality={100}
					/>
				</div>
				{/* right side */}
				<div className='h-60 flex flex-col items-center justify-center space-y-4 bg-gradient-to-r from-[#ffecec] to-[#ffe9d4] -mt-3 sm:mt-0 rounded-b-xl sm:p-5 md:p-10 col-span-3 sm:rounded-r-3xl'>
					<p className='font-semibold text-xl self-stretch text-[#3b3c4b] sm:text-2xl lg:text-3xl flex items-center justify-center text-center'>
						Join Suav and take advantage all of the perks that comes with it
					</p>

					{/* <button className='bg-[#371a4d] text-white p-3 rounded-lg'>
						Become a stylist
					</button> */}
				</div>
			</div>
		</section>
	);
}
