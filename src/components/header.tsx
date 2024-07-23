'use client';

import React from 'react';

import Link from 'next/link';
import { useSelectedLayoutSegment } from 'next/navigation';

import useScroll from '@/hooks/use-scroll';
import { cn } from '@/lib/utils';
import { UserNav } from './user-nav';
import SuavLogo from './suav-logo';

const Header = () => {
	const scrolled = useScroll(5);
	const selectedLayout = useSelectedLayoutSegment();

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
			<div className='flex h-full items-center justify-between px-5'>
				<div className='flex items-center space-x-4'>
					<Link
						href='/'
						className='flex flex-row space-x-3 items-center justify-start md:hidden '
					>
						<SuavLogo />
					</Link>
				</div>

				<div className='hidden md:block'>
					<UserNav />
				</div>
			</div>
		</div>
	);
};

export default Header;
