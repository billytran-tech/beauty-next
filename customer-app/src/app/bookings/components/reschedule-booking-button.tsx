'use client';
import React from 'react';
import { Button } from '@/components/button';
import { toast } from 'sonner';

export function RescheduleBookingButton() {
	return (
		<Button
			onClick={() =>
				toast.error('Reschedule Not Available', {
					description:
						'We are unable to reschedule your booking at the moment. Please try again later.',
				})
			}
			className='w-56 sm:w-48'
		>
			Reschedule{' '}
		</Button>
	);
}
