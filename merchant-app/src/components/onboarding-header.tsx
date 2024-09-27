'use client';

import React from 'react';

import Link from 'next/link';
import { useSelectedLayoutSegment } from 'next/navigation';

import useScroll from '@/hooks/use-scroll';
import { cn } from '@/lib/utils';
import { UserNav } from './user-nav';
import SuavLogo from './suav-logo';
import { Button } from './button';
import { toast } from 'sonner';
import { signOut } from 'next-auth/react';

const OnboardingHeader = () => {
	const scrolled = useScroll(5);
	const selectedLayout = useSelectedLayoutSegment();

	const handleLogout = async () => {
		// toast.promise()
		toast.loading('Signing you out.');
		try {
			await signOut({ callbackUrl: '/api/auth/logout' });
		} catch (error) {
			console.error('Logout error:', error);
		}

		// toast(<div>A custom toast with default styling</div>, { duration: 5000 });
		// toast.custom((t) => (
		// 	<div className='border bg-white shadow-md rounded-md h-20 flex space-x-6 items-center p-2'>
		// 		<Avatar className='h-12 w-12'>
		// 				<AvatarImage src='/avatars/02.png' alt='user avatar' />
		// 				<AvatarFallback>TP</AvatarFallback>
		// 		</Avatar>
		// 		<div>
		// 			<p className='font-semibold text-gray-700'>New Booking </p>
		// 			<p className='text-sm text-gray-500'>Service Details [Date] [Time] </p>
		// 		</div>
		// 		<button
		// 			className='text-xs bg-black rounded-md text-white p-1'
		// 			onClick={() => toast.dismiss(t)}
		// 		>
		// 			Dismiss
		// 		</button>
		// 	</div>
		// ));

		// toast.error("Oops! Logout doesn't seem to work.");
		// toast.success('Just Kidding. It Works.');
		// toast.warning('Or maybe it might not be.');
	};

	return (
		<div
			className={cn(
				`sticky inset-x-0 top-0 z-30 w-full transition-all border-b border-gray-200 h-[64px]`,
				{
					'border-b border-gray-200 bg-white/75 backdrop-blur-lg': scrolled,
					'border-b border-gray-200 bg-white': selectedLayout,
				}
			)}
		>
			<div className='flex h-full items-center justify-end px-5'>
				{/* <div className='flex items-center space-x-4'>
					<Link
						href='/'
						className='flex flex-row space-x-3 items-center justify-start md:hidden '
					>
						<SuavLogo />
					</Link>
				</div> */}

				<div className='hidden md:block'>
					<Button variant='redOutline' onClick={() => handleLogout()}>
						Logout
					</Button>
				</div>
			</div>
		</div>
	);
};

export default OnboardingHeader;
