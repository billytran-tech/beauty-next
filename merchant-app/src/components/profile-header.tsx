'use client';
import React, { useEffect, useState } from 'react';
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
import { useMediaQuery } from '@/hooks/use-media-query';
import {
	Drawer,
	DrawerContent,
	DrawerFooter,
	DrawerHeader,
	DrawerTitle,
	DrawerTrigger,
} from '@/components/drawer';
import { Loader2, SquarePen, Upload } from 'lucide-react';
import { Button } from './button';
import { useDropzone } from 'react-dropzone';
import Image from 'next/image';
import { toast } from 'sonner';
import {
	getMerchantProfile,
	getSignedProfileImageFileUrl,
	uploadProfileImage,
} from '@/app/actions';

const ProfileHeader = ({
	...profile_info
}: {
	name: string;
	profession: string;
	profile_picture_url: string;
}) => {
	const [selectedFile, setSelectedFile] = useState<File | null>();
	const [isLoading, setIsLoading] = useState<boolean>(false);

	const [open, setOpen] = useState<boolean>(false);
	const isDesktop = useMediaQuery('(min-width: 768px');

	const { getRootProps, getInputProps } = useDropzone({
		maxFiles: 1,
		onDrop: (acceptedFiles) => {
			const imageFiles = acceptedFiles.filter((file) =>
				file.type.startsWith('image/')
			);
			setSelectedFile(imageFiles[0]);
		},
	});

	const uploadImage = async () => {
		if (!selectedFile) return;
		const toastId = toast('Suav');
		toast.loading('Uploading Image...', { id: toastId });
		setIsLoading(true);

		try {
			// Get the signed URL
			const signedUrlResponse = await getSignedProfileImageFileUrl();
			if (!signedUrlResponse.success) {
				toast.error('Failed to get signed URL for image upload', {
					id: toastId,
				});
				setIsLoading(false);
				return;
			}

			const signedUrl = signedUrlResponse.success.url;

			// Upload the image to the signed URL
			await fetch(signedUrl, {
				method: 'PUT',
				body: selectedFile,
				headers: {
					'Content-Type': selectedFile.type,
				},
			});

			// Update the profile image URL
			const uploadResponse = await uploadProfileImage(signedUrl.split('?')[0]);
			if (uploadResponse.error) {
				toast.error('Failed to update profile image URL', { id: toastId });
				setIsLoading(false);
				return;
			}

			toast.success('Image uploaded successfully', { id: toastId });
		} catch (error) {
			console.error('Error uploading image:', error);
			toast.error('Failed to Upload Image', { id: toastId });
		} finally {
			setIsLoading(false);
		}
	};

	const handleRemoveImage = () => {
		setSelectedFile(null);
	};
	return (
		<div className='flex flex-col items-start justify-center h-32 md:h-48 w-full '>
			<div className='flex h-full items-center space-x-3 p-2'>
				<div className='relative'>
					<Avatar className='w-14 h-14 lg:w-16 lg:h-16 border border-black'>
						<AvatarImage
							src={`${profile_info.profile_picture_url}`}
							alt='user avatar'
							style={{ objectFit: 'cover' }}
						/>
						<AvatarFallback>TP</AvatarFallback>
					</Avatar>
					<div className='absolute right-0 -mt-5 p-px flex items-center justify-center'>
						{isDesktop ? (
							<Dialog open={open} onOpenChange={setOpen}>
								<DialogTrigger
									asChild
									className='bg-white w-6 h-6 flex items-center justify-center p-px border shadow-md rounded-md cursor-pointer'
								>
									<SquarePen className='w-5 h-5' />
								</DialogTrigger>
								<DialogContent className='sm:max-w-[450px] w-full max-w-[300px] bg-white'>
									<DialogHeader>
										<DialogTitle>Edit Profile Photo</DialogTitle>
									</DialogHeader>
									<div className='grid gap-4 py-4 grid-cols-3'>
										<div className='bg-blue-500 bg-opacity-20 rounded-lg h-32 w-32 col-span-3 sm:col-span-1 relative'>
											<Image
												src={
													selectedFile
														? URL.createObjectURL(selectedFile)
														: `${profile_info.profile_picture_url}`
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
											className='w-full bg-[#f7f7f7] h-32 col-span-3 sm:col-span-2 border-2 border-dashed rounded-lg relative hover:border-[#00bfcc] cursor-pointer flex flex-col items-center justify-center gap-[20px]'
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
										{/* <Button type='submit'>Save changes</Button> */}
										<Button
											className=''
											variant='outline'
											type='button'
											onClick={() => setOpen(false)}
										>
											Cancel
										</Button>
										<Button
											className=''
											disabled={isLoading}
											type='submit'
											onClick={uploadImage}
										>
											{isLoading ? (
												<>
													<Loader2 className='mr-2 h-4 w-4 animate-spin' />
													Please wait
												</>
											) : (
												'Save'
											)}
										</Button>
									</DialogFooter>
								</DialogContent>
							</Dialog>
						) : (
							<Drawer open={open} onOpenChange={setOpen}>
								<DrawerTrigger
									asChild
									className='bg-white w-6 h-6 flex items-center justify-center p-px border shadow-md rounded-md cursor-pointer'
								>
									<SquarePen className='w-5 h-5' />
								</DrawerTrigger>
								{/* <DrawerHeader className='relative'>
									<DrawerTitle>Edit Profile Photo</DrawerTitle>
								</DrawerHeader> */}
								<DrawerContent className='bg-white px-5 pb-5'>
									<p className='pb-5 text-lg font-semibold leading-none tracking-tight'>
										Edit Profile Picture
									</p>
									<div className='grid gap-4 py-4 grid-cols-3'>
										<div className='bg-blue-500 bg-opacity-20 rounded-lg h-32 w-32 col-span-3 sm:col-span-1 relative'>
											<Image
												src={
													selectedFile
														? URL.createObjectURL(selectedFile)
														: `${profile_info.profile_picture_url}`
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
											className='w-full bg-[#f7f7f7] h-32 col-span-3 sm:col-span-2 border-2 border-dashed rounded-lg relative hover:border-[#00bfcc] cursor-pointer flex flex-col items-center justify-center gap-[20px]'
										>
											<Upload />
											<p className='text-sm'>
												{' '}
												Click to browse and upload images
											</p>
											<input {...getInputProps()} />
										</div>
									</div>
									<div className='flex items-center justify-center space-x-4'>
										<Button
											className=''
											variant='outline'
											type='button'
											onClick={() => setOpen(false)}
										>
											Cancel
										</Button>
										<Button
											className=''
											disabled={isLoading}
											type='submit'
											onClick={uploadImage}
										>
											{isLoading ? (
												<>
													<Loader2 className='mr-2 h-4 w-4 animate-spin' />
													Please wait
												</>
											) : (
												'Save'
											)}
										</Button>
									</div>
								</DrawerContent>

								{/* <DrawerFooter > */}
								{/* <Button type='submit'>Save changes</Button> */}
								{/* </DrawerFooter> */}
							</Drawer>
						)}
					</div>
				</div>

				<div className=''>
					<p className='font-bold text-lg'>{profile_info.name}</p>
					<p className=''>{profile_info.profession}</p>
				</div>
			</div>

			<TabNav />
		</div>
	);
};

export default ProfileHeader;
