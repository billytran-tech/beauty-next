import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/tabs';
import Payments from './components/payments';
import Payouts from './components/payouts';
import Documents from './components/documents';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import PaymentsOnboarding from './components/payments-onboarding';
import FinanceDashboardWelcome from './components/finance-dashboard-welcome';
import StripeSettings from './components/stripe-settings';
import BankAccountForm from './components/bank-account-form';
import { Button } from '@/components/button';

export default async function Finances() {
	const session = await getServerSession(authOptions);
	// console.log(session?.user?.stripeAccount?.details_submitted);
	// console.log(session?.user?.stripeAccount?.details_submitted === false);
	if (
		session?.user?.stripeAccount === null ||
		session?.user?.stripeAccount === undefined
	) {
		return (
			<>
				<h1 className='font-bold text-2xl'>Finance Dashboard</h1>
				<FinanceDashboardWelcome />
			</>
		);
	}
	if (session?.user?.stripeAccount?.details_submitted === false) {
		return (
			<>
				<h1 className='font-bold text-2xl'>Finance Dashboard</h1>
				<PaymentsOnboarding />
				<p></p>
			</>
		);
	}

	return (
		<>
			<h1 className='font-bold text-2xl'>Finance Dashboard</h1>

			<Tabs defaultValue='payments' className='space-y-4'>
				<TabsList className='bg-slate-100 '>
					<TabsTrigger
						value='payments'
						className='data-[state=active]:bg-white'
					>
						Payments
					</TabsTrigger>
					<TabsTrigger
						value='payouts'
						className='data-[state=active]:bg-white space-x-2'
					>
						Payouts
					</TabsTrigger>
					{/* <TabsTrigger
						value='documents'
						className='data-[state=active]:bg-white space-x-2'
					>
						Documents
					</TabsTrigger> */}
					<TabsTrigger
						value='accounts'
						className='data-[state=active]:bg-white space-x-2'
					>
						Account
					</TabsTrigger>
				</TabsList>
				<TabsContent value='payments'>
					<Payments />
				</TabsContent>
				<TabsContent value='payouts'>
					<Payouts />
				</TabsContent>
				<TabsContent value='documents'>
					<Documents />
				</TabsContent>
				<TabsContent value='accounts'>
					<StripeSettings />
				</TabsContent>
			</Tabs>
		</>
	);
}
