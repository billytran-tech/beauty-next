import React from 'react';
import Image from 'next/image';
import { Button } from '@/components/button';

export default function ProfileMediaPage() {
	return (
		<div className='h-[calc(100vh-200px)] p-2'>

		<div className='h-full border border-black flex items-center justify-center '>
					<div className='flex md:flex-row flex-col space-x-6 rounded-xl  p-3 shadow-xl -mt-32 h-fit'>
						<div className='flex flex-col space-y-4'>
							<Image
								src='/images/undraw_online_media_re_r9qv.png'
								width={300}
								height={300}
								alt='Picture of the author'
							/>
						</div>
						<div className=' flex flex-col justify-center space-y-4'>
							<p className='font-semibold text-2xl'>Introduce yourself to the world!</p>
							<p className='md:w-96 w-full'>
								Upload a short video telling your future customers a little bit about yourself, what you specialise in and why you choose Suav!
							</p>
							<Button className='w-44'>Let&apos;s get Started</Button>
						</div>
					</div>
				</div>
				</div>
	);
}
