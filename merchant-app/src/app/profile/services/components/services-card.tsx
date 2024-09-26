'use client';
import React, { FC, useState } from 'react';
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
import { Button, buttonVariants } from '@/components/button';
import { deleteService } from '@/app/actions';
import { toast } from 'sonner';
import ServiceForm from '@/components/merchant/forms/service-form';
// import ImageSlider from '@/components/image-slider';
import { Icon } from '@iconify/react';
import ImageSlider from '@/components/image-slider';
import { useMediaQuery } from '@/hooks/use-media-query';

interface Currency {
	code: string;
	symbol: string;
	name: string;
}
interface Price {
	currency: Currency;
	amount: string;
}

interface ServiceType {
	_id: string;
	service_name: string;
	duration_minutes: number;
	description: string;
	price: Price;
	images: string[];
}

interface ServicesListProps {
	services: ServiceType;
}
const ServiceCard = ({ service }: { service: ServiceType }) => {
	const [open, setOpen] = useState<boolean>(false);

	const isDesktop = useMediaQuery('(min-width: 768px)');
	// console.log(service, 'SERVICE');
	const handleDeleteService = async () => {
		const toastId = toast('Suav');
		toast.loading('Deleting Service', { id: toastId });
		const result = await deleteService(service._id);
		if (result.error) {
			toast.error(`Error: ${result.status}`, {
				id: toastId,
				description: JSON.stringify(result.message),
			});
		} else {
			toast.success('Service Deleted', { id: toastId });
		}
	};
	return (
		<div>
			{/* <span className='font-bold text-4xl'>Services</span> */}
			<div className='h-[470px] w-[350px] border border-black rounded-lg p-3 space-y-3'>
				<p className='font-bold text-lg'>{service.service_name}</p>
				<div className='flex space-x-4 items-center'>
					<p className='text-[#00bfcc] font-bold'>
						{service.price.currency.symbol} {service.price.amount}
					</p>
					<Icon icon='bi:dot' height='22' width='22' />
					<p>{service.duration_minutes}mins</p>
				</div>
				<p className='text-[#292c37] h-[5.5rem] overflow-y-scroll'>
					{service.description}{' '}
				</p>

				<div className='h-52 w-full border rounded-lg relative overflow-hidden bg-[#292c37]'>
					{/* bg-[#292c37] */}
					<ImageSlider images={service.images || []} />
				</div>
				<div className='w-full flex space-x-4'>
					<AlertDialog>
						<AlertDialogTrigger
							className={`${buttonVariants({
								variant: 'outline',
							})}  w-full h-8 border-2 border-red-600 text-red-600`}
						>
							{/* <span className='text-red-600 font-semibold'> */}
							Delete
							{/* </span> */}
						</AlertDialogTrigger>
						<AlertDialogContent className='bg-white'>
							<AlertDialogHeader>
								<AlertDialogTitle>Delete Service ?</AlertDialogTitle>
								<AlertDialogDescription>
									This action cannot be undone.
								</AlertDialogDescription>
							</AlertDialogHeader>
							<AlertDialogFooter className=''>
									<AlertDialogCancel className='h-10'>Cancel</AlertDialogCancel>
									<AlertDialogAction
										onClick={handleDeleteService}
										className='bg-red-600 h-10'
									>
										Delete
									</AlertDialogAction>

							</AlertDialogFooter>
						</AlertDialogContent>
					</AlertDialog>

					{isDesktop ? (
						<AlertDialog open={open} onOpenChange={setOpen}>
							<AlertDialogTrigger className={`w-full h-8 ${buttonVariants()}`}>
								Edit
							</AlertDialogTrigger>
							<AlertDialogContent className='bg-white'>
								<AlertDialogHeader>
									<AlertDialogTitle className='px-5'>
										Edit Service
									</AlertDialogTitle>
								</AlertDialogHeader>
								<ServiceForm
									currency={service.price.currency}
									service={service}
									cancelComponent={
										<AlertDialogCancel className='text-[#00bfcc] w-full border-[#00bfcc] '>
											Cancel
										</AlertDialogCancel>
									}
								/>

								{/* <AlertDialogFooter>
									<AlertDialogAction>Continue</AlertDialogAction>
								</AlertDialogFooter> */}
							</AlertDialogContent>
						</AlertDialog>
					) : (
						<Drawer open={open} onOpenChange={setOpen}>
							<DrawerTrigger className={`w-full h-8 ${buttonVariants()}`}>
								Edit
							</DrawerTrigger>
							<DrawerContent className='bg-white'>
								<DrawerHeader>
									<DrawerTitle className='px-5'>Edit Service</DrawerTitle>
								</DrawerHeader>
								<ServiceForm
									currency={service.price.currency}
									service={service}
									cancelComponent={
										<Button
											variant='outline'
											type='button'
											className='text-[#00bfcc] w-full border-[#00bfcc] '
											onClick={() => setOpen(false)}
										>
											Cancel
										</Button>
									}
								/>
							</DrawerContent>
						</Drawer>
					)}
				</div>
			</div>
		</div>
	);
};

export default ServiceCard;
