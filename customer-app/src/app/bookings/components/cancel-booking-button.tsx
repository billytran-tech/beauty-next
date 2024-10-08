'use client';
import React from 'react';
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

import { Button } from '@/components/button';
import { CancelBooking } from '../data/actions';
import { toast } from 'sonner';

export function CancelBookingButton({ booking_id }: { booking_id?: string }) {
	const handleCancelation = async () => {
		if (!booking_id) {
			return;
		}
		const toastId = toast('Cancelling...');
		toast.loading('Cancelling Booking', {
			id: toastId,
		});
		const result = await CancelBooking(booking_id);
		if (result.error) {
			toast.error(`Error: ${result.status}`, {
				id: toastId,
				description: JSON.stringify(result.message),
			});
			// setIsSubmitting(false);
		} else {
			toast.success('Booking Cancelled', { id: toastId });
		}
	};
	return (
		<AlertDialog>
			<AlertDialogTrigger asChild>
				<Button variant='redOutline' className='w-56 sm:w-48'>
					Cancel
				</Button>
			</AlertDialogTrigger>
			<AlertDialogContent className='bg-white'>
				<AlertDialogHeader>
					<AlertDialogTitle>Are you sure?</AlertDialogTitle>
					<AlertDialogDescription>
						This action cannot be undone.
					</AlertDialogDescription>
				</AlertDialogHeader>
				<AlertDialogFooter>
					<AlertDialogCancel>Close</AlertDialogCancel>
					<AlertDialogAction onClick={handleCancelation}>
						Continue
					</AlertDialogAction>
				</AlertDialogFooter>
			</AlertDialogContent>
		</AlertDialog>
	);
}
