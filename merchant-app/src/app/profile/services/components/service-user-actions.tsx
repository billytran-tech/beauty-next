'use client';
import React, { useState } from 'react';
import { Button, buttonVariants } from '@/components/button';
import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
	AlertDialogTrigger,
} from '@/components/alert-dialog';
import {
	Drawer,
	DrawerContent,
	DrawerFooter,
	DrawerHeader,
	DrawerTitle,
	DrawerTrigger,
} from '@/components/drawer';
import ServiceForm from '@/components/merchant/forms/service-form';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/tabs';
import { OperatingHours } from './operating-hours';
import { BlockedDatesPicker } from './blocked-dates';
import { useMediaQuery } from '@/hooks/use-media-query';

type Currency = {
	code: string;
	symbol: string;
	name: string;
};
export function ServicePageUserActions({
	currency,
	schedule,
}: {
	currency: Currency;
	schedule: any;
}) {
	const [addProductOpen, setAddProductOpen] = useState<boolean>(false);
	const [availabilityOpen, setAvailabilityOpen] = useState<boolean>(false);
	const isDesktop = useMediaQuery('(min-width: 768px');

	if (isDesktop) {
		return (
			<>
				<AlertDialog open={addProductOpen} onOpenChange={setAddProductOpen}>
					<AlertDialogTrigger
						className={`h-9 w-32 md:w-44 ${buttonVariants()}`}
					>
						Add Product
					</AlertDialogTrigger>
					<AlertDialogContent className='bg-white'>
						<AlertDialogHeader>
							<AlertDialogTitle className='px-5'>Add Product</AlertDialogTitle>
						</AlertDialogHeader>
						<ServiceForm
							currency={currency}
							cancelComponent={
								<AlertDialogCancel className='text-[#00bfcc] w-full border-[#00bfcc] '>
									Cancel
								</AlertDialogCancel>
							}
						/>
					</AlertDialogContent>
				</AlertDialog>

				<AlertDialog open={availabilityOpen} onOpenChange={setAvailabilityOpen}>
					<AlertDialogTrigger
						className={`bg-[#d9e0e5] text-[#3b3c4b] h-9 w-32 md:w-44 border-none ${buttonVariants(
							{
								variant: 'outline',
							}
						)}`}
					>
						Edit My Availability
					</AlertDialogTrigger>
					<AlertDialogContent className='bg-white'>
						<AlertDialogHeader>
							<AlertDialogTitle className='px-5'>
								Edit Availability
							</AlertDialogTitle>
						</AlertDialogHeader>

						<Tabs defaultValue='availability' className=''>
							<TabsList className='grid w-full grid-cols-2'>
								<TabsTrigger value='availability'>Available Hours</TabsTrigger>
								<TabsTrigger value='blocked-dates'>Blocked Dates</TabsTrigger>
							</TabsList>
							<TabsContent value='availability'>
								<OperatingHours
									schedule={schedule.daily_schedule}
									cancel_component={
										<AlertDialogCancel>Cancel</AlertDialogCancel>
									}
									blocked_dates={schedule.blocked_dates}
								/>
							</TabsContent>
							<TabsContent value='blocked-dates'>
								<BlockedDatesPicker
									cancel_component={
										<AlertDialogCancel>Cancel</AlertDialogCancel>
									}
									schedule={schedule.daily_schedule}
									blocked_dates={schedule.blocked_dates}
								/>
							</TabsContent>
						</Tabs>
					</AlertDialogContent>
				</AlertDialog>
			</>
		);
	}
	return (
		<>
			<Drawer open={addProductOpen} onOpenChange={setAddProductOpen}>
				<DrawerTrigger className={`h-9 w-32 md:w-44 ${buttonVariants()}`}>
					Add Product
				</DrawerTrigger>
				<DrawerContent className='bg-white'>
					<p className='pb-5 text-lg font-semibold leading-none tracking-tight'>
						Add Product
					</p>
					<ServiceForm
						currency={currency}
						cancelComponent={
							<Button
								variant='outline'
								type='button'
								className='text-[#00bfcc] w-full border-[#00bfcc]'
								onClick={() => setAddProductOpen(false)}
							>
								Cancel
							</Button>
						}
					/>
				</DrawerContent>
			</Drawer>

			<Drawer open={availabilityOpen} onOpenChange={setAvailabilityOpen}>
				<DrawerTrigger
					className={`bg-[#d9e0e5] text-[#3b3c4b] h-9 w-32 md:w-44 border-none ${buttonVariants(
						{
							variant: 'outline',
						}
					)}`}
				>
					Edit My Availability
				</DrawerTrigger>
				<DrawerContent className='bg-white px-3'>
					<p className='pb-5 text-lg font-semibold leading-none tracking-tight'>
						Edit Availability
					</p>

					<Tabs defaultValue='availability' className=''>
						<TabsList className='grid w-full grid-cols-2'>
							<TabsTrigger value='availability'>Available Hours</TabsTrigger>
							<TabsTrigger value='blocked-dates'>Blocked Dates</TabsTrigger>
						</TabsList>
						<TabsContent value='availability'>
							<OperatingHours
								schedule={schedule.daily_schedule}
								cancel_component={
									<Button
										variant='outline'
										type='button'
										onClick={() => setAvailabilityOpen(false)}
									>
										Cancel
									</Button>
								}
								blocked_dates={schedule.blocked_dates}
							/>
						</TabsContent>
						<TabsContent value='blocked-dates'>
							<BlockedDatesPicker
								cancel_component={
									<Button
										variant='outline'
										type='button'
										onClick={() => setAvailabilityOpen(false)}
									>
										Cancel
									</Button>
								}
								schedule={schedule.daily_schedule}
								blocked_dates={schedule.blocked_dates}
							/>
						</TabsContent>
					</Tabs>
				</DrawerContent>
			</Drawer>
		</>
	);
}
