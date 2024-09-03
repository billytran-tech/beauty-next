'use client';
import React, { useState, Key, RefObject } from 'react';
import styles from '@/components/merchant/forms/form.module.css';
import { Textarea } from '@/components/textarea';
import { Icon } from '@iconify/react';
import { useDropzone } from 'react-dropzone';
import Image from 'next/image';
import { Button } from '@/components/button';

const ServiceForm = () => {
	const [selectedFiles, setSelectedFiles] = useState<File[] | null>(null);
	const [imagePreviews, setImagePreviews] = useState<string[]>([]);

	const handleImageUpload = (imageFiles: File[]) => {
		const imageFilesFiltered = imageFiles.filter((file) =>
			file.type.startsWith('image/')
		);
		setSelectedFiles((prevSelectedFiles) => [
			...(prevSelectedFiles || []),
			...imageFilesFiltered,
		]);
		console.log(selectedFiles, 'SELECTED FILES...');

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

	const handleRemoveImage = (index: Key | null | undefined) => {
		if (imagePreviews.length > 0) {
			const newImages = imagePreviews.filter((_, i) => i !== index);
			setImagePreviews(newImages);
		}
	};

	const { getRootProps, getInputProps } = useDropzone({
		onDrop: handleImageUpload,
	});
	return (
		<form className='h-fit space-y-4 flex flex-col items-stretch min-w-[250px] w-full border-2 border-dashed border-black mt-2 p-5 rounded-lg '>
			<div className={styles.InputBox}>
				<label htmlFor='product_name' className={styles.OverviewLabel}>
					Product Name
				</label>
				<input
					className={styles.OverviewInput}
					id='product_name'
					placeholder='Product Name'
				/>
			</div>
			<div className='flex space-x-4'>
				<div className={styles.InputBox}>
					<label htmlFor='duration' className={styles.OverviewLabel}>
						Duration (hours)
					</label>
					<input
						className={styles.OverviewInput}
						id='duration'
						type='number'
						placeholder='0'
						// {...formik.getFieldProps('name')}
					/>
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
							// {...formik.getFieldProps('name')}
						/>
						<div className='h-full w-16 bg-[#d5d5d5] text-[#707070] flex items-center text-center justify-center rounded-lg'>
							US$
						</div>
					</div>
				</div>
			</div>
			<div className=''>
				<label htmlFor='description' className={styles.OverviewLabel}>
					Description
				</label>
				<Textarea placeholder='Product description...' />
			</div>

			{imagePreviews.length > 0 ? (
				<div className=' flex space-x-3 overflow-scroll'>
					{imagePreviews.map((image, idx: Key | null | undefined) => {
						// console.log(image, 'IMADE');
						return (
							<div key={idx} className='flex flex-col w-16 h-20 relative'>
								<div className='flex w-16 relative h-16 border border-gray-500 rounded-lg'>
									<Image
										src={image}
										alt='image-preview'
										// layout='fill'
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
									{' '}
									Remove
								</button>
							</div>
						);
					})}
				</div>
			) : null}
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
				<Button className='w-full' variant='outline' type='button'>
					Cancel
				</Button>
				<Button className='w-full' type='button'>
					Add Product
				</Button>
			</div>
		</form>
	);
};

export default ServiceForm;
