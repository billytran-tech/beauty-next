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

import React from 'react';
// import VerifyPhone from '@/app/onboarding/components/verify-phone';
import ServiceForm from '@/components/merchant/forms/service-form';

export default function MyServicesPage() {
	const services = [];
	// const cancelRef = useRef<HTMLButtonElement | undefined>(undefined);
	// const continueRef = useRef<HTMLButtonElement | undefined>(undefined);
	return (
		<div className='h-[calc(100vh-200px)]'>
			{services.length > 0 ? (
				<div>
					<span className='font-bold text-4xl'>Services</span>
				</div>
			) : (
				<div className='h-full border border-black flex items-center justify-center -mt-14'>
					<div className='border border-dashed border-black flex flex-col space-y-4'>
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
								<ServiceForm />
								<AlertDialogFooter>
									<AlertDialogCancel className='bg-red-100 text-red-600 h-6 border-red-600 text-sm'>
										Close Dialog
									</AlertDialogCancel>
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
