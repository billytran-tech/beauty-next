'use client';
import React, { useState, Key, RefObject, ReactElement, FC } from 'react';
import styles from '@/components/merchant/forms/form.module.css';
import { Textarea } from '@/components/textarea';
import { Icon } from '@iconify/react';
import { useDropzone } from 'react-dropzone';
import Image from 'next/image';
import { Loader2 } from 'lucide-react';

import { Button } from '@/components/button';
import { useFormik } from 'formik';
import { toast } from 'sonner';
import {
	createService,
	updateService,
	getSignedServiceFileUrl,
} from '@/app/actions';
import { ServiceValidate } from '@/lib/validate';

interface Currency {
	code: string;
	symbol: string;
	name: string;
}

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

interface ServiceFormProps {
	cancelComponent: ReactElement;
	currency: Currency;
	service?: ServiceType;
}
const ServiceForm: FC<ServiceFormProps> = ({
	cancelComponent,
	currency,
	service,
}) => {
	const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
	const [imagePreviews, setImagePreviews] = useState<string[]>(
		service?.images || []
	);
	const [removedImages, setRemovedImages] = useState<string[]>([]);
	const [isSubmitting, setIsSubmitting] = React.useState(false);

	const [durationHours, setDurationHours] = useState<number>(
		service ? Math.floor(service.duration_minutes / 60) : 0
	);
	const [durationMinutes, setDurationMinutes] = useState<number>(
		service ? service.duration_minutes % 60 : 0
	);

	const handleImageUpload = (imageFiles: File[]) => {
		const imageFilesFiltered = imageFiles.filter((file) =>
			file.type.startsWith('image/')
		);
		setSelectedFiles((prevSelectedFiles) => [
			...(prevSelectedFiles || []),
			...imageFilesFiltered,
		]);

		const newImages = imageFilesFiltered.map((file) => ({
			name: file.name,
			size: file.size,
			src: URL.createObjectURL(file),
		}));

		const newImagesSRCArray = newImages.map((image) => image.src);

		setImagePreviews((prevImages) => [
			...(prevImages || []),
			...newImagesSRCArray,
		]);
	};

	const handleRemoveImage = (index: number) => {
		const removedImage = imagePreviews[index];
		setImagePreviews((prevImages) => prevImages.filter((_, i) => i !== index));

		if (service?.images?.includes(removedImage)) {
			setRemovedImages((prev) => [...prev, removedImage]);
		} else {
			setSelectedFiles((prevFiles) => prevFiles.filter((_, i) => i !== index));
		}

		formik.setFieldValue(
			'images',
			imagePreviews.filter((_, i) => i !== index)
		);
	};

	const { getRootProps, getInputProps } = useDropzone({
		onDrop: handleImageUpload,
	});

	const formik = useFormik({
		initialValues: {
			service_name: service ? service.service_name : '',
			price_amount: service ? Number(service.price.amount) : 0,
			duration_hrs: service ? Math.floor(service.duration_minutes / 60) : 0,
			duration_mins: service ? service.duration_minutes % 60 : 0,
			description: service ? service.description : '',
			images: service ? service.images : [],
		},
		validate: ServiceValidate,
		onSubmit: async (values) => {
			setIsSubmitting(true);
			const toastId = toast('Suav');

			let imageUrlsForUpload: string[] = [];

			// Upload new images
			for (const file of selectedFiles) {
				const signedUrlResponse = await getSignedServiceFileUrl();
				if (signedUrlResponse.success) {
					const signedUrl = signedUrlResponse.success.url;
					await fetch(signedUrl, {
						method: 'PUT',
						body: file,
						headers: {
							'Content-Type': file.type,
						},
					});
					imageUrlsForUpload.push(signedUrl.split('?')[0]);
				} else {
					toast.error('Failed to get signed URL for image upload');
					setIsSubmitting(false);
					return;
				}
			}

			// Combine existing images (excluding removed ones) with newly uploaded images
			const updatedImages = [
				...(service?.images?.filter((img) => !removedImages.includes(img)) ||
					[]),
				...imageUrlsForUpload,
			];
			const duration_in_mins = values.duration_hrs * 60 + values.duration_mins;

			const data = {
				service_name: values.service_name,
				price: {
					currency: currency,
					amount: String(values.price_amount),
				},
				out_call: false,
				duration_minutes: duration_in_mins,
				description: values.description,
				images: updatedImages,
			};

			if (service) {
				toast.loading('Updating Product Information...', { id: toastId });
				const result = await updateService(data, service._id);
				if (result.error) {
					toast.error(`Error: ${result.status}`, {
						id: toastId,
						description: JSON.stringify(result.message),
					});
					setIsSubmitting(false);
				} else {
					toast.success('Service Updated Successfully', {
						id: toastId,
					});
				}
			} else {
				toast.loading('Uploading Product Information...', { id: toastId });
				const result = await createService(data);
				if (result.error) {
					toast.error(`Error: ${result.status}`, {
						id: toastId,
						description: JSON.stringify(result.message),
					});
					setIsSubmitting(false);
				} else {
					toast.success('Service Created Successfully', {
						id: toastId,
					});
				}
			}
			setIsSubmitting(false);
		},
	});
	return (
		<form
			className='h-fit space-y-4 flex flex-col items-stretch min-w-[250px] w-full  mt-2 p-5 rounded-lg '
			onSubmit={formik.handleSubmit}
		>
			<div className={styles.InputBox}>
				<label htmlFor='product_name' className={styles.OverviewLabel}>
					Product Name
				</label>
				<input
					className={styles.OverviewInput}
					id='product_name'
					placeholder='Product Name'
					{...formik.getFieldProps('service_name')}
				/>
				{formik.touched.service_name && formik.errors.service_name && (
					<span className={styles.ErrorSpan}>{formik.errors.service_name}</span>
				)}
			</div>
			<div className='flex flex-col space-x-0 sm:flex-row sm:space-x-4'>
				<div className={styles.InputBox}>
					<label htmlFor='duration' className={styles.OverviewLabel}>
						Duration
					</label>
					<div className='flex'>
						<input
							className={styles.OverviewInput}
							id='duration_hrs'
							type='number'
							placeholder='0'
							min={0}
							max={23}
							{...formik.getFieldProps('duration_hrs')}
						/>
						<div className=' h-full min-w-10 sm:text-base bg-[#d5d5d5] text-[#707070] flex items-center text-center justify-center rounded-lg'>
							hrs
						</div>
						<input
							className={styles.OverviewInput}
							id='duration_mins'
							type='number'
							placeholder='0'
							min={0}
							max={59}
							{...formik.getFieldProps('duration_mins')}
						/>
						<div className=' h-full min-w-10 bg-[#d5d5d5] text-[#707070] flex items-center text-center justify-center rounded-lg'>
							mins
						</div>
					</div>
					{formik.errors.duration_mins && (
						<span className={styles.ErrorSpan}>
							{formik.errors.duration_mins}
						</span>
					)}
					{formik.errors.duration_hrs && (
						<span className={styles.ErrorSpan}>
							{formik.errors.duration_hrs}
						</span>
					)}
				</div>
				<div className={styles.InputBox}>
					<label htmlFor='price' className={styles.OverviewLabel}>
						Price
					</label>
					<div className='h-[44px] flex'>
						<input
							className={styles.OverviewInput}
							id='price'
							placeholder='0'
							type='number'
							{...formik.getFieldProps('price_amount')}
						/>
						<div className='h-full w-16 bg-[#d5d5d5] text-[#707070] flex items-center text-center justify-center rounded-lg'>
							{currency.code}
						</div>
					</div>
					{formik.touched.price_amount && formik.errors.price_amount && (
						<span className={styles.ErrorSpan}>
							{formik.errors.price_amount}
						</span>
					)}
				</div>
			</div>
			<div className=''>
				<label htmlFor='description' className={styles.OverviewLabel}>
					Description
				</label>
				<Textarea
					placeholder='Product description...'
					{...formik.getFieldProps('description')}
				/>
				{formik.touched.description && formik.errors.description && (
					<span className={styles.ErrorSpan}>{formik.errors.description}</span>
				)}
			</div>

			{imagePreviews.length > 0 && (
				<div className='flex space-x-3 overflow-x-auto'>
					{imagePreviews.map((image, idx) => (
						<div key={idx} className='flex flex-col w-16 h-20 relative'>
							<div className='flex w-16 relative h-16 border border-gray-500 rounded-lg'>
								<Image
									src={image}
									alt='image-preview'
									fill
									style={{
										objectFit: 'cover',
									}}
									className='overflow-hidden rounded-lg'
								/>
							</div>
							<button
								type='button'
								onClick={() => handleRemoveImage(idx)}
								className='h-4 bg-red-200 font-semibold text-xs text-red-600 z-2 rounded-md'
							>
								Remove
							</button>
						</div>
					))}
				</div>
			)}
			<div
				className='w-full min-h-12 rounded-lg bg-[#f7f7f7]'
				{...getRootProps()}
			>
				<div className='relative hover:border-[#00bfcc] cursor-pointer w-full min-h-12 flex flex-col items-center justify-center gap-[20px] rounded-lg border border-dashed border-[#717171]'>
					<Icon icon='lucide:upload' height='24' width='24' />
					<p className='text-sm'> Click to browse and upload images</p>
					<input {...getInputProps()} />
				</div>
			</div>

			<div className='flex w-full space-x-4'>
				{cancelComponent}
				<Button className='w-full' disabled={isSubmitting} type='submit'>
					{isSubmitting ? (
						<>
							<Loader2 className='mr-2 h-4 w-4 animate-spin' />
							Please wait
						</>
					) : service ? (
						'Edit Product'
					) : (
						'Add Product'
					)}
				</Button>
			</div>
		</form>
	);
};

export default ServiceForm;
