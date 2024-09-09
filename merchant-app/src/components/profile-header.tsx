'use client';
import React, { useState } from 'react';
import TabNav from './tab-nav';
import { Avatar, AvatarFallback, AvatarImage } from './avatar';
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from '@/components/dialog';
import { SquarePen, Upload } from 'lucide-react';
import { Button } from './button';
import { useDropzone } from 'react-dropzone';
import Image from 'next/image';

const ProfileHeader = () => {
	const [selectedFile, setSelectedFile] = useState<File | null>();
	// const [imagePreview, setImagePreview] = useState<string|null>();

	// const handleImageUpload = (imageFile: File) => {

	// 		// file.type.startsWith('image/')

	// 	setSelectedFile(imageFile);

	// 	const newImage = {
	// 		name: imageFile.name,
	// 		size: imageFile.size,
	// 		src: URL.createObjectURL(imageFile),
	// 	};

	// 	// const newImagesSRCArray = newImages.map((image) => image.src);

	// 	setImagePreview(newImage.src);

	// 	// formik.setFieldValue('images', imagePreviews);
	// };

	// const { getRootProps, getInputProps } = useDropzone({
	// 	onDrop: handleImageUpload,
	// });
	const { getRootProps, getInputProps } = useDropzone({
		maxFiles: 1,
		onDrop: (acceptedFiles) => {
			const imageFiles = acceptedFiles.filter((file) =>
				file.type.startsWith('image/')
			);
			setSelectedFile(imageFiles[0]);
		},
	});

	const handleRemoveImage = () => {
		setSelectedFile(null);
	};

	return (
		<div className='flex flex-col items-start justify-center h-32 md:h-48 w-full border border-dashed border-black'>
			<div className='flex h-full items-center space-x-3 p-2'>
				<div className='relative'>
					<Avatar className='w-14 h-14 lg:w-16 lg:h-16 border border-black'>
						<AvatarImage
							src='/images/SBH1.png'
							alt='user avatar'
							style={{ objectFit: 'cover' }}
						/>
						<AvatarFallback>TP</AvatarFallback>
					</Avatar>
					<div className='absolute right-0 -mt-5 p-px flex items-center justify-center'>
						<Dialog>
							<DialogTrigger
								asChild
								className='bg-white w-6 h-6 flex items-center justify-center p-px border shadow-md rounded-md cursor-pointer'
							>
								<SquarePen className='w-5 h-5' />
							</DialogTrigger>
							<DialogContent className='sm:max-w-[450px] w-[450px] bg-white'>
								<DialogHeader>
									<DialogTitle>Edit Profile Photo</DialogTitle>
								</DialogHeader>
								<div className='grid gap-4 py-4 grid-cols-3'>
									<div className='bg-blue-500 bg-opacity-20 rounded-lg h-32 w-32 col-span-1 relative'>
										<Image
											src={
												selectedFile ? URL.createObjectURL(selectedFile) : ''
											}
											alt='Profile Image'
											fill
											style={{
												objectFit: 'cover',
											}}
											className='rounded-lg'
										/>
										<div
											onClick={handleRemoveImage}
											className='cursor-pointer flex items-center justify-center w-full h-6 bg-red-200 z-5 absolute bottom-0 rounded-b-lg text-red-600 font-semibold'
										>
											Remove
										</div>
									</div>
									<div
										{...getRootProps()}
										className='bg-[#f7f7f7] h-32 col-span-2 border-2 border-dashed rounded-lg relative hover:border-[#00bfcc] cursor-pointer flex flex-col items-center justify-center gap-[20px]'
									>
										<Upload />
										<p className='text-sm'>
											{' '}
											Click to browse and upload images
										</p>
										<input {...getInputProps()} />
									</div>
								</div>
								<DialogFooter>
									<Button type='submit'>Save changes</Button>
								</DialogFooter>
							</DialogContent>
						</Dialog>
					</div>
				</div>

				<div className=''>
					<p className='font-bold text-lg'>Title</p>
					<p className=''>Profession</p>
				</div>
			</div>

			{/* <TabNav /> */}
		</div>
	);
};

export default ProfileHeader;
