import { Button, buttonVariants } from '@/components/button';
import Image from 'next/image';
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

import React, { Key } from 'react';
// import VerifyPhone from '@/app/onboarding/components/verify-phone';
import ServiceForm from '@/components/merchant/forms/service-form';
import { getMyServices, getUserCountry, getUserCurrency } from '@/app/actions';
import ServiceCard from './components/services-card';

type Currency = {
	code: string;
	symbol: string;
	name: string;
};
type Price = {
	currency: Currency;
	amount: string;
};

type ServiceType = {
	_id: string;
	service_name: string;
	duration_minutes: number;
	description: string;
	price: Price;
};

function isCurrency(data: any): data is Currency {
	return (
		typeof data === 'object' &&
		data !== null &&
		typeof data.code === 'string' &&
		typeof data.symbol === 'string' &&
		typeof data.name === 'string'
	);
}

function isPrice(data: any): data is Price {
	return (
		typeof data === 'object' &&
		data !== null &&
		isCurrency(data.currency) &&
		typeof data.amount === 'string'
	);
}

function isServiceType(data: any): data is ServiceType {
	return (
		typeof data === 'object' &&
		data !== null &&
		typeof data._id === 'string' &&
		typeof data.service_name === 'string' &&
		typeof data.duration_minutes === 'number' &&
		typeof data.description === 'string' &&
		isPrice(data.price)
	);
}

function isServiceTypeList(data: any): data is ServiceType[] {
	return Array.isArray(data) && data.every(isServiceType);
}
function validateServiceTypeList(data: any): ServiceType[] {
	if (!isServiceTypeList(data)) {
		throw new Error('Data is not a list of ServiceType objects');
	}
	return data;
}
export default async function MyServicesPage() {
	// const services = [];
	const services = validateServiceTypeList((await getMyServices()).message);
	const currency = await getUserCurrency();

	// console.log(isServiceType(services).valueOf());
	// const cancelRef = useRef<HTMLButtonElement | undefined>(undefined);
	// const continueRef = useRef<HTMLButtonElement | undefined>(undefined);
	return (
		<div className='h-[calc(100vh-200px)] p-2'>
			<div className='w-full space-x-4 py-4'>
				{services.length > 0 ? (
					<>
						<AlertDialog>
							<AlertDialogTrigger
								className={`h-9 w-32 md:w-44 ${buttonVariants()}`}
							>
								Add Product
							</AlertDialogTrigger>
							<AlertDialogContent className='bg-white'>
								<AlertDialogHeader>
									<AlertDialogTitle className='px-5'>
										Add Product
									</AlertDialogTitle>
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

						<AlertDialog>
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
								<div className='flex items-center justify-center p-5'>
									<p className='font-semibold text-2xl'>Nothing Here Yet.</p>
								</div>

								<AlertDialogFooter>
									<AlertDialogCancel>Cancel</AlertDialogCancel>
									<AlertDialogAction>Continue</AlertDialogAction>
								</AlertDialogFooter>
							</AlertDialogContent>
						</AlertDialog>
					</>
				) : null}
			</div>

			{services.length > 0 ? (
				<div className='flex gap-6 flex-wrap'>
					{services.map((item, idx: Key | null | undefined) => {
						if (isServiceType(item)) {
							return <ServiceCard key={idx} service={item} />;
						}
					})}
				</div>
			) : (
				<div className='h-full border border-black flex items-center justify-center '>
					<div className='border border-dashed border-black flex flex-col space-y-4 -mt-14'>
						<Image
							src='/images/curly-hair-bro.png'
							width={250}
							height={250}
							alt='Picture of the author'
						/>
						<AlertDialog>
							<AlertDialogTrigger className={`w-full ${buttonVariants()}`}>
								Open
							</AlertDialogTrigger>
							<AlertDialogContent className='bg-white'>
								<AlertDialogHeader>
									<AlertDialogTitle className='px-5'>
										Add Product
									</AlertDialogTitle>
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
					</div>
				</div>
			)}
		</div>
	);
}
