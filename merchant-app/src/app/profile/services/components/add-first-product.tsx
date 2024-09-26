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
import { useMediaQuery } from '@/hooks/use-media-query';
type Currency = {
	code: string;
	symbol: string;
	name: string;
};

export function AddFirstProduct({ currency }: { currency: Currency }) {
	const [open, setOpen] = useState<boolean>(false);
	const isDesktop = useMediaQuery('(min-width: 768px)');

	if (isDesktop) {
		return (
			<AlertDialog open={open} onOpenChange={setOpen}>
				<AlertDialogTrigger className={`w-full ${buttonVariants()}`}>
					Add First Product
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
					<AlertDialogFooter>
						{/* <AlertDialogAction>Continue</AlertDialogAction> */}
					</AlertDialogFooter>
				</AlertDialogContent>
			</AlertDialog>
		);
	}
	return (
		<Drawer open={open} onOpenChange={setOpen}>
			<DrawerTrigger className={`w-full ${buttonVariants()}`}>
				Add First Product
			</DrawerTrigger>
			<DrawerContent className='bg-white'>
				<DrawerHeader>
					<DrawerTitle className='px-5'>Add Product</DrawerTitle>
				</DrawerHeader>
				<ServiceForm
					currency={currency}
					cancelComponent={
						<Button
							variant='outline'
							onClick={() => setOpen(false)}
							className='w-full'
						>
							Cancel
						</Button>
					}
				/>
			</DrawerContent>
		</Drawer>
	);
}
