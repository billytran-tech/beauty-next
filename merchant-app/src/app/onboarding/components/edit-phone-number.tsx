'use client';
import React, { useState } from 'react';
import {
	AlertDialog,
	AlertDialogContent,
	AlertDialogTrigger,
} from '@/components/alert-dialog';
import { Drawer, DrawerContent, DrawerTrigger } from '@/components/drawer';
import { useMediaQuery } from '@/hooks/use-media-query';
import styles from '@/components/merchant/forms/form.module.css';
import { Button } from '@/components/button';
import { toast } from 'sonner';
import { updatePhoneNumber } from '@/app/actions';

function EditPhoneNumber({ country_code }: { country_code: string }) {
	const [open, setOpen] = useState<boolean>(false);
	const [phoneNumber, setPhoneNumber] = useState<string>('');
	const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
	const isDesktop = useMediaQuery('(min-width: 768px)');

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setIsSubmitting(true);
		const toastId = toast('Submitting');
		toast.loading('Submitting...', {
			id: toastId,
		});

		try {
			const result = await updatePhoneNumber(phoneNumber);
			if (result.error) {
				toast.error(`Error: ${result.status}`, {
					id: toastId,
					description: JSON.stringify(result.message),
				});
				setIsSubmitting(false);
			} else {
				toast.success(JSON.stringify(result.message), {
					id: toastId,
				});
				setOpen(false);
			}
			// if (!response.ok) {
			// 	toast.error('Request Failed', {
			// 		id: toastId,
			// 		description: 'Contact Support or Try Again Later',
			// 	});
			// 	return;
			// }

			// toast.success('Phone number updated successfully', {
			// 	id: toastId,
			// 	description: '',
			// });
			// setOpen(false);
		} catch (error) {
			toast.error('Failed to update phone number');
		} finally {
			setIsSubmitting(false);
		}
	};

	const content = (
		<div className='space-y-4'>
			<p className='text-lg font-bold '>Edit Phone Number</p>
			<EditNumberField
				country_info={country_code}
				phoneNumber={phoneNumber}
				setPhoneNumber={setPhoneNumber}
			/>
			<div className='w-full flex justify-end space-x-4'>
				<Button variant='outline' onClick={() => setOpen(false)}>
					Cancel
				</Button>
				<Button type='button' onClick={handleSubmit} disabled={isSubmitting}>
					{isSubmitting ? 'Submitting...' : 'Submit'}
				</Button>
			</div>
		</div>
	);

	if (isDesktop) {
		return (
			<AlertDialog open={open} onOpenChange={setOpen}>
				<AlertDialogTrigger className='text-xs underline font-medium cursor-pointer text-[#00BFCC]'>
					Click Here to Change Phone Number
				</AlertDialogTrigger>
				<AlertDialogContent className='bg-white'>{content}</AlertDialogContent>
			</AlertDialog>
		);
	}
	return (
		<Drawer open={open} onOpenChange={setOpen}>
			<DrawerTrigger className='text-xs underline font-medium cursor-pointer text-[#00BFCC]'>
				Click Here to Change Phone Number
			</DrawerTrigger>
			<DrawerContent className=' p-5 space-y-4 bg-white'>
				{content}
			</DrawerContent>
		</Drawer>
	);
}

export default EditPhoneNumber;

const EditNumberField = ({
	phoneNumber,
	setPhoneNumber,
	country_info,
}: {
	phoneNumber: string;
	setPhoneNumber: (value: string) => void;
	country_info: string;
}) => {
	return (
		<div className='flex'>
			<div className='w-32 h-[65px] gap-[15px] mb-[10px] mt-[7px] space-y-2'>
				<p className={styles.OverviewLabel}>Country</p>
				<div className='tex-sm sm:text-base flex items-center justify-center border-2 rounded-l-lg h-[44px] sm:p-2 text-[#00bfcc] font-medium border-[#00bfcc]'>
					{country_info}
				</div>
			</div>
			<div className='h-[65px] gap-[15px] mb-[10px] mt-[7px] space-y-2 w-full'>
				<label htmlFor='Phone' className=''>
					Phone Number
				</label>
				<input
					className='h-[44px] border rounded-r-lg p-2 w-full'
					id='phone_number'
					type='tel'
					value={phoneNumber}
					onChange={(e) => setPhoneNumber(e.target.value)}
				/>
			</div>
		</div>
	);
};
