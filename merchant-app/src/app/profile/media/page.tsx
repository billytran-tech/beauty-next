'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Button } from '@/components/button';
import {
	Dialog,
	DialogContent,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from '@/components/dialog';
import {
	Drawer,
	DrawerContent,
	DrawerFooter,
	DrawerHeader,
	DrawerTitle,
	DrawerTrigger,
} from '@/components/drawer';
import { useDropzone } from 'react-dropzone';
import { Loader2, Upload } from 'lucide-react';
import { toast } from 'sonner';
import {
	getSignedIntroVideoFileUrl,
	uploadIntroVideoUrl,
	getMerchantProfile,
} from '@/app/actions';
import { useMediaQuery } from '@/hooks/use-media-query';

export default function ProfileMediaPage() {
	const [selectedFile, setSelectedFile] = useState<File | null>();
	const [isLoading, setIsLoading] = useState<boolean>(false);
	const [introVideoUrl, setIntroVideoUrl] = useState<string | null>(null);

	const [open, setOpen] = useState<boolean>(false);
	const isDesktop = useMediaQuery('(min-width: 768px)');
	useEffect(() => {
		const fetchProfile = async () => {
			const profileData = await getMerchantProfile();
			setIntroVideoUrl(profileData.message.intro_video_url);
		};

		fetchProfile();
	}, []);

	const { getRootProps, getInputProps } = useDropzone({
		maxFiles: 1,
		onDrop: (acceptedFiles) => {
			const videoFiles = acceptedFiles.filter((file) =>
				file.type.startsWith('video/')
			);
			setSelectedFile(videoFiles[0]);
		},
	});

	const uploadVideo = async () => {
		if (!selectedFile) return;
		const toastId = toast('Suav');
		toast.loading('Uploading Video...', { id: toastId });
		setIsLoading(true);

		try {
			// Get the signed URL
			const signedUrlResponse = await getSignedIntroVideoFileUrl();
			if (!signedUrlResponse.success) {
				toast.error('Failed to get signed URL for video upload', {
					id: toastId,
				});
				setIsLoading(false);
				return;
			}

			const signedUrl = signedUrlResponse.success.url;

			// Upload the video to the signed URL
			await fetch(signedUrl, {
				method: 'PUT',
				body: selectedFile,
				headers: {
					'Content-Type': selectedFile.type,
				},
			});

			// Update the intro video URL
			const uploadResponse = await uploadIntroVideoUrl(signedUrl.split('?')[0]);
			if (uploadResponse.error) {
				toast.error('Failed to update intro video URL', { id: toastId });
				setIsLoading(false);
				return;
			}

			toast.success('Video uploaded successfully', { id: toastId });
			setIntroVideoUrl(signedUrl.split('?')[0]);
		} catch (error) {
			console.error('Error uploading video:', error);
			toast.error('Failed to Upload Video', { id: toastId });
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<div className='h-[calc(100vh-200px)] p-2'>
			<div className='h-full flex items-center justify-center'>
				{introVideoUrl ? (
					<div className='flex flex-col items-center'>
						<video
							src={introVideoUrl}
							controls
							className='rounded-lg shadow-lg'
							width='600'
						/>
					</div>
				) : (
					<div className='flex md:flex-row flex-col space-x-6 rounded-xl p-3 shadow-xl md:-mt-32 h-fit'>
						<div className='flex flex-col space-y-4'>
							<Image
								src='/images/undraw_online_media_re_r9qv.png'
								width={300}
								height={300}
								alt='Picture of the author'
							/>
						</div>
						<div className='flex flex-col justify-center space-y-4'>
							<p className='font-semibold text-2xl'>
								Introduce yourself to the world!
							</p>
							<p className='md:w-96 w-full'>
								Upload a short video telling your future customers a little bit
								about yourself, what you specialise in and why you choose Suav!
							</p>
							{isDesktop ? (
								<Dialog open={open} onOpenChange={setOpen}>
									<DialogTrigger
										asChild
										className='flex items-center justify-center p-px border shadow-md rounded-md cursor-pointer'
									>
										<Button className='w-44'>Let&apos;s get Started</Button>
									</DialogTrigger>
									<DialogContent className='sm:max-w-[450px] w-full max-w-[300px] bg-white'>
										<DialogHeader>
											<DialogTitle>Edit Profile Video</DialogTitle>
										</DialogHeader>
										<div className='grid gap-4 py-4 grid-cols-3'>
											<div className='bg-blue-500 bg-opacity-20 rounded-lg h-32 w-32 col-span-3 sm:col-span-1 relative'>
												<Image
													src={
														selectedFile
															? URL.createObjectURL(selectedFile)
															: ''
													}
													alt='Profile Video'
													fill
													style={{
														objectFit: 'cover',
													}}
													className='rounded-lg'
												/>
												<div
													// onClick={handleRemoveVideo}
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
													Click to browse and upload your video
												</p>
												<input {...getInputProps()} />
											</div>
										</div>
										<DialogFooter>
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
												onClick={uploadVideo}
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
										className='flex items-center justify-center p-px border shadow-md rounded-md cursor-pointer'
									>
										<Button className='w-44'>Let&apos;s get Started</Button>
									</DrawerTrigger>
									<DrawerContent className='bg-white px-5 pb-5'>
										<p className='pb-5 text-lg font-semibold leading-none tracking-tight'>
											Edit Profile Video
										</p>
										<div className='grid gap-4 py-4 grid-cols-3'>
											<div className='bg-blue-500 bg-opacity-20 rounded-lg h-32 w-32 col-span-3 sm:col-span-1 relative'>
												<Image
													src={
														selectedFile
															? URL.createObjectURL(selectedFile)
															: ''
													}
													alt='Profile Video'
													fill
													style={{
														objectFit: 'cover',
													}}
													className='rounded-lg'
												/>
												<div
													// onClick={handleRemoveVideo}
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
													Click to browse and upload your video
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
												onClick={uploadVideo}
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
								</Drawer>
							)}
						</div>
					</div>
				)}
			</div>
		</div>
	);
}
