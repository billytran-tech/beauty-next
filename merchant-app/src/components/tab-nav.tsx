'use client';
import React from 'react';
import { Tabs, TabsList, TabsTrigger } from '@/components/tabs';
import { TABNAV_ITEMS } from '@/constants';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { usePathname } from 'next/navigation';
import { ScrollArea, ScrollBar } from './scroll-area';

function TabNav() {
	const pathname = usePathname();
	return (
		<div className='relative border-b border-gray-400 w-full'>
			<ScrollArea className=''>
				<div className='w-[320px] md:w-[500px]  flex justify-start rounded-none space-x-4'>
					{TABNAV_ITEMS.map((item, idx) => {
						return (
							<Link
								key={idx}
								href={item.path}
								className={cn(
									`text-sm data-[state=active]:shadow-none min-w-14 rounded-none shadow-none text-center ${
										pathname === item.path ? 'border-b-4 border-[#00bfcc]' : ''
									}`
								)}
								// value={item.value}
							>
								{item.title}
							</Link>
						);
					})}
				</div>
				<ScrollBar className='invisible' orientation='horizontal' />
			</ScrollArea>
		</div>
	);
}

export default TabNav;
