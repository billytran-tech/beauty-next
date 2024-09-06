import React from 'react';
import { Metadata } from 'next';
import Image from 'next/image';
import { CircleCheck } from 'lucide-react';


import { Button } from '@/components/button';
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '@/components/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/tabs';
// import { CalendarDateRangePicker } from '@/components/dashboard/date-range-picker';
// import { MainNav } from "./components/main-nav"
import { Overview } from '@/components/dashboard/overview';
import { RecentSales } from '@/components/dashboard/recent-sales';
import { Icon } from '@iconify/react';
import { Progress } from '@/components/progress';
import { Checkbox } from '@/components/checkbox';
import Link from 'next/link';

// import { Search } from "./components/search"
// import TeamSwitcher from "./components/team-switcher"
// import { UserNav } from "./components/user-nav"

export const metadata: Metadata = {
	title: 'Dashboard',
	description: 'Example dashboard app built using the components.',
};

export default function DashboardPage() {
	return (
		<>
			<div className='md:hidden'>
				<Image
					src='/examples/dashboard-light.png'
					width={1280}
					height={866}
					alt='Dashboard'
					className='block dark:hidden'
				/>
				<Image
					src='/examples/dashboard-dark.png'
					width={1280}
					height={866}
					alt='Dashboard'
					className='hidden dark:block'
				/>
			</div>
			<div className='hidden flex-col md:flex'>
				<div className='flex-1 space-y-4 p-8 pt-6'>
					<div className='flex items-center justify-between space-y-2'>
						<h2 className='text-3xl font-bold tracking-tight'>Welcome Back 👋</h2>

						{/* <div className='flex items-center space-x-2'>
							<CalendarDateRangePicker />
							<Button>Download</Button>
						</div> */}
					</div>
					<div className='w-full flex space-x-6'>
						<div className='bg-[#00bfcc] bg-opacity-20 flex-1 p-5 space-y-4 flex flex-col rounded-xl'>
							<p className='font-semibold text-lg'>
								Complete Your Profile To Become a Stylist
							</p>
							<div className='space-y-1 '>
								<p className='text-gray-500'>
									Your profile completion is at 0%
								</p>
								<Progress value={0} className='' />
							</div>

							<div className='flex space-x-2 items-center line-through'>
								<CircleCheck id='item1' className='text-white border-none' fill='#00bfcc' />
								<div className='grid gap-1.5 leading-none'>
									<label
										htmlFor='item1'
										className='text-sm font-medium leading-none peer-diabled:cursor-not-allowed peer-disabled:opacity-70'
									>
										Some completed item
									</label>
								</div>
							</div>
							<div className='flex space-x-2 items-center line-through'>
								<CircleCheck id='item1' className='text-white border-none' fill='#00bfcc'  />
								<div className='grid gap-1.5 leading-none'>
									<label
										htmlFor='item1'
										className='text-sm font-medium leading-none peer-diabled:cursor-not-allowed peer-disabled:opacity-70'
									>
										Some other completed item
									</label>
								</div>
							</div>
							<div className='flex space-x-2 items-center'>
								<CircleCheck id='item1' className='text-white border-none' fill='#e2e8f0'  />
								<div className='grid gap-1.5 leading-none'>
									<label
										htmlFor='item1'
										className='text-sm font-medium leading-none peer-diabled:cursor-not-allowed peer-disabled:opacity-70'
									>
										Some incomplete item
									</label>
								</div>
							</div>
							<div className='flex space-x-2 items-center'>
								<CircleCheck id='item1' className='text-white border-none' fill='#e2e8f0' />
								<div className='grid gap-1.5 leading-none'>
									<label
										htmlFor='item1'
										className='text-sm font-medium leading-none peer-diabled:cursor-not-allowed peer-disabled:opacity-70'
									>
										Some other incomplete item
									</label>
								</div>
							</div>
							<div className='flex space-x-2 items-center'>
								<CircleCheck id='item1' className='text-white' fill='#e2e8f0' />
								<div className='grid gap-1.5 leading-none'>
									<label
										htmlFor='item1'
										className='text-sm font-medium leading-none peer-diabled:cursor-not-allowed peer-disabled:opacity-70'
									>
										Get Your First Customer
									</label>
								</div>
							</div>
						</div>

						<div className='bg-gradient-to-r  from-[#a33ba9] to-[#7a1d8f] flex items-center justify-center p-5 h-32 space-x-6 rounded-xl'>
							<div>
								<p className='font-bold text-2xl text-white'>Help?</p>
								<p className='text-[#ffffff9c]'>Watch How To Use Suav</p>
							</div>
							<Icon
								icon='carbon:play-filled'
								height={48}
								width={48}
								className='text-[#ffffff9c]'
							/>
						</div>
					</div>
					<Tabs defaultValue='overview' className='space-y-4'>
						<TabsList className='bg-slate-100'>
							<TabsTrigger
								value='overview'
								className='data-[state=active]:bg-white'
							>
								Overview
							</TabsTrigger>
							<TabsTrigger
								value='analytics'
								className='data-[state=active]:bg-white'
							>
								Analytics
							</TabsTrigger>
							<TabsTrigger
								value='notifications'
								className='data-[state=active]:bg-white'
							>
								Notifications
							</TabsTrigger>
						</TabsList>
						<TabsContent value='overview' className='space-y-4'>
							<div className='grid gap-4 md:grid-cols-2 lg:grid-cols-4'>
								<Card>
									<CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
										<CardTitle className='text-sm font-medium'>
											Total Revenue
										</CardTitle>
										<svg
											xmlns='http://www.w3.org/2000/svg'
											viewBox='0 0 24 24'
											fill='none'
											stroke='currentColor'
											strokeLinecap='round'
											strokeLinejoin='round'
											strokeWidth='2'
											className='h-4 w-4 text-muted-foreground'
										>
											<path d='M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6' />
										</svg>
									</CardHeader>
									<CardContent>
										<div className='text-2xl font-bold'>$45,231.89</div>
										<p className='text-xs text-muted-foreground'>
											+20.1% from last month
										</p>
									</CardContent>
								</Card>

								<Card>
									<CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
										<CardTitle className='text-sm font-medium'>
											Sales This Month
										</CardTitle>
										<svg
											xmlns='http://www.w3.org/2000/svg'
											viewBox='0 0 24 24'
											fill='none'
											stroke='currentColor'
											strokeLinecap='round'
											strokeLinejoin='round'
											strokeWidth='2'
											className='h-4 w-4 text-muted-foreground'
										>
											<rect width='20' height='14' x='2' y='5' rx='2' />
											<path d='M2 10h20' />
										</svg>
									</CardHeader>
									<CardContent>
										<div className='text-2xl font-bold'>+12,234</div>
										<p className='text-xs text-muted-foreground'>
											+19% from last month
										</p>
									</CardContent>
								</Card>
								<Card>
									<CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
										<CardTitle className='text-sm font-medium'>
											Average Customers Per Month
										</CardTitle>
										<svg
											xmlns='http://www.w3.org/2000/svg'
											viewBox='0 0 24 24'
											fill='none'
											stroke='currentColor'
											strokeLinecap='round'
											strokeLinejoin='round'
											strokeWidth='2'
											className='h-4 w-4 text-muted-foreground'
										>
											<path d='M22 12h-4l-3 9L9 3l-3 9H2' />
										</svg>
									</CardHeader>
									<CardContent>
										<div className='text-2xl font-bold'>+573</div>
										<p className='text-xs text-muted-foreground'>
											+201 since last hour
										</p>
									</CardContent>
								</Card>
								<Card>
									<CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
										
										{/* <svg
											xmlns='http://www.w3.org/2000/svg'
											viewBox='0 0 24 24'
											fill='none'
											stroke='currentColor'
											strokeLinecap='round'
											strokeLinejoin='round'
											strokeWidth='2'
											className='h-4 w-4 text-muted-foreground'
										>
											<path d='M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2' />
											<circle cx='9' cy='7' r='4' />
											<path d='M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75' />
										</svg> */}
									</CardHeader>
									<CardContent className='flex flex-col items-center space-y-2'>
										<Button>Withdraw Earnings</Button>
										<Link href='#' className='text-sm text-gray-500 underline'>Manage Payments</Link>
									</CardContent>
								</Card>
							</div>
							<div className='grid gap-4 md:grid-cols-2 lg:grid-cols-7'>
								<Card className='col-span-4'>
									<CardHeader>
										<CardTitle>Overview</CardTitle>
									</CardHeader>
									<CardContent className='pl-2'>
										<Overview />
									</CardContent>
								</Card>
								<Card className='col-span-3'>
									<CardHeader>
										<CardTitle>Recent Sales</CardTitle>
										<CardDescription>
											You made 265 sales this month.
										</CardDescription>
									</CardHeader>
									<CardContent>
										<RecentSales />
									</CardContent>
								</Card>
							</div>
						</TabsContent>
						<TabsContent value='analytics' className='space-y-4'>
							<div className=''>
								<span className='font-semibold text-2xl'>
									There's Nothing Here.
								</span>
							</div>
						</TabsContent>
						<TabsContent value='notifications' className='space-y-4'>
							<div className=''>
								<span className='font-semibold text-2xl'>
									There's Nothing Here.
								</span>
							</div>
						</TabsContent>
					</Tabs>
				</div>
			</div>
		</>
	);
}
