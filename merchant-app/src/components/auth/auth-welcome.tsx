'use client';
import React from 'react';
import { Button } from '@/components/button';
import SuavLogo from '../suav-logo';
import { signIn } from 'next-auth/react';
import { toast } from 'sonner';

const WelcomeAuthComponent = () => {
	return (
		<div className='border rounded-lg shadow-lg h-64 md:w-96 min-w-80 bg-white flex items-center flex-col justify-center space-y-4'>
			<SuavLogo />

			<div className='flex flex-col space-y-4 w-fit items-center'>
				<p className='font-semibold xs:text-base sm:text-lg'>
					Suav Beauty for Business
				</p>

				<Button onClick={() => signIn('auth0')} className='w-full'>
					Sign In
				</Button>

				<button
					onClick={() =>
						toast.error('Action Not Available', {
							description: 'Not Setup in This Environment.',
						})
					}
					className='text-[#00bfcc] text-sm'
				>
					Looking to find stylists on Suav ?
				</button>
			</div>
		</div>
	);
};

export default WelcomeAuthComponent;
