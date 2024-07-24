'use client';
import React from 'react';
import { Tabs, TabsList, TabsTrigger } from '@/components/tabs';
import { TABNAV_ITEMS } from '@/constants';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { usePathname } from 'next/navigation';

function TabNav() {
	const pathname = usePathname();
	return (
		<Tabs className='w-full'>
			<TabsList className='w-full flex justify-start border-b border-gray-400 rounded-none'>
				{TABNAV_ITEMS.map((item, idx) => {
					return (
						<Link key={idx} href={item.path}>
							<TabsTrigger
								className={cn(
									`data-[state=active]:shadow-none -mb-1 rounded-none shadow-none ${
										pathname === item.path ? 'border-b-4 border-[#00bfcc]' : ''
									}`
								)}
								value={item.value}
							>
								{item.title}
							</TabsTrigger>
						</Link>
					);
				})}
			</TabsList>
		</Tabs>
	);
}

export default TabNav;
