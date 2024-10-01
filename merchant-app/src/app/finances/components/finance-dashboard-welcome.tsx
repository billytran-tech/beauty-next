'use client';
import React from 'react';
import { Button } from '@/components/button';
import BusinessDetailsForm from './business-form';

export default function FinanceDashboardWelcome() {
	return (
		<>
			<div className='text-sm space-y-4 max-w-md'>
				<p>
					Suav Beauty partners with Stripe to help you receive payments and keep
					your personal bank and details secure.{' '}
				</p>

				<p>Please confirm the following details</p>
				<BusinessDetailsForm email='tphaahla+1@suavbeauty.com' />
			</div>
		</>
	);
}
