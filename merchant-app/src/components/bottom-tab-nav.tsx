'use client';
import React from 'react';
import Link from 'next/link';
import { BOTTOM_NAV_ITEMS } from '@/constants';
import { usePathname } from 'next/navigation';

function BottomTabNavComponent() {
	const pathname = usePathname();

	return (
		<div className='fixed bottom-0 left-0 right-0 z-50 bg-background shadow-lg border-t md:hidden bg-white'>
			<nav className='flex h-12 w-full items-center justify-around'>
				{BOTTOM_NAV_ITEMS.map((item, idx) => (
					<Link
						key={idx}
						href={item.path}
						className={`flex flex-col items-center justify-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground data-[active=true]:text-primary data-[active=true]:font-semibold ${
							item.path === pathname ? 'text-[#00bfcc]' : ''
						}`}
					>
						{item.icon}
						<span className='text-[0.6rem]'>{item.title}</span>
					</Link>
				))}
			</nav>
		</div>
	);
}

export default BottomTabNavComponent;
