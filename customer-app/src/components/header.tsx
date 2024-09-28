'use client';

import React from 'react';

import Link from 'next/link';
import { usePathname, useSelectedLayoutSegment } from 'next/navigation';

import useScroll from '@/hooks/use-scroll';
import { cn } from '@/lib/utils';
import { UserNav } from './user-nav';
import SuavLogo from './suav-logo';
import { NavItem } from '@/types';
import { NAV_ITEMS } from '@/constants';
import { Button } from './button';
import { HomePageCallToAction } from './home/call-to-action';

const Header = () => {
	const scrolled = useScroll(5);
	const selectedLayout = useSelectedLayoutSegment();
	const pathname = usePathname();
	console.log(pathname, 'CURRENT PATH');

	return (
		<div
			className={cn(
				`sticky inset-x-0 top-0 z-30 w-full transition-all border-b border-gray-200 h-[64px]  ${
					pathname === '/explore' ? '' : 'xl:px-24 2xl:px-56'
				}`,
				{
					'border-b border-gray-200 bg-white/75 backdrop-blur-lg': scrolled,
					'border-b border-gray-200 bg-white': selectedLayout,
				}
			)}
		>
			<div className='flex h-full items-center justify-between px-5 space-x-5'>
				<div className='flex items-center space-x-4'>
					<Link
						href='/'
						className='flex flex-row space-x-3 items-center justify-start'
					>
						<SuavLogo />
					</Link>
					{/* <div className='hidden md:flex space-x-2'>
						{NAV_ITEMS.map((item, idx) => {
							return <MenuItem key={idx} item={item} />;
						})}
					</div> */}
				</div>

				<div className='hidden md:block'>
					{/* <UserNav /> */}
					{/* <Button variant='suav' className='w-full h-12 md:w-56'>
						Get Early Access
					</Button> */}
					<HomePageCallToAction />
				</div>
			</div>
		</div>
	);
};

export default Header;

const MenuItem = ({ item }: { item: NavItem }) => {
	const pathname = usePathname();
	// const [subMenuOpen, setSubMenuOpen] = useState(false);
	// const toggleSubMenu = () => {
	// 	setSubMenuOpen(!subMenuOpen);
	// };

	return (
		<div className=''>
			<Link
				href={item.path}
				className={`flex flex-row h-full space-x-2 items-center rounded-lg hover:bg-zinc-100}`}
			>
				<span
					className={
						item.path === pathname
							? 'text-[#00bfcc] pl-4'
							: 'text-gray-300 pl-4'
					}
				>
					{item.icon}
				</span>
				<span
					className={` ${
						item.path === pathname ? ' flex text-[#00bfcc]' : 'text-gray-300'
					}`}
				>
					{item.title}
				</span>
			</Link>
		</div>
	);
};
