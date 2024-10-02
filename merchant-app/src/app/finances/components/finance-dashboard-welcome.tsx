import React from 'react';
import BusinessDetailsForm from './business-form';
import { getMerchantProfile } from '@/app/actions';
import { getServerSession } from 'next-auth';

export default async function FinanceDashboardWelcome() {
	const merchant = await getMerchantProfile();
	const business_name = merchant.message.name;
	const country_code = merchant.message.location.country.code;
	const session = await getServerSession();
	const email = session?.user.email;

	return (
		<>
			<div className='text-sm space-y-4 max-w-md'>
				<p>
					Suav Beauty partners with Stripe to help you receive payments and keep
					your personal bank and details secure.{' '}
				</p>

				<p>Let&apos;s get started by confirming your details</p>
				
				<BusinessDetailsForm businessName={business_name} country={country_code} email={email} />
			</div>
		</>
	);
}
