'use client';
import React from 'react';
import { signIn } from 'next-auth/react';
import { Button } from '@/components/button';
import Icon from '@iconify/react';

export default function SignInFromResultCardButton() {
	return (
		<Button onClick={() => signIn('auth0')} className='w-1/2 space-x-2'>
			{/* <Icon
				className='text-white'
				icon='lucide:calendar'
				width='16'
				height='16'
			/> */}
			<span>Book</span>
		</Button>
	);
}
