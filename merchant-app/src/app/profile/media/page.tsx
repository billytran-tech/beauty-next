'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/button';
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from '@/components/dialog';
import { useDropzone } from 'react-dropzone';
import { Loader2, SquarePen, Upload } from 'lucide-react';

export default function ProfileMediaPage() {
	const [selectedFile, setSelectedFile] = useState<File | null>();
	const [isLoading, setIsLoading] = useState<boolean>(false);

	const { getRootProps, getInputProps } = useDropzone({
		maxFiles: 1,
		onDrop: (acceptedFiles) => {
			const imageFiles = acceptedFiles.filter((file) =>
				file.type.startsWith('image/')
			);
			setSelectedFile(imageFiles[0]);
		},
	});

	return (
		<div className='h-[calc(100vh-200px)] p-2'>
			<div className='h-full  flex items-center justify-center '>
				<div className='flex md:flex-row flex-col space-x-6 rounded-xl  p-3 shadow-xl md:-mt-32 h-fit'>
					<div className='flex flex-col space-y-4'>
						<Image
							src='/images/undraw_online_media_re_r9qv.png'
							width={300}
							height={300}
							alt='Picture of the author'
						/>
					</div>
					<div className=' flex flex-col justify-center space-y-4'>
						<p className='font-semibold text-2xl'>
							Introduce yourself to the world!
						</p>
						<p className='md:w-96 w-full'>
							Upload a short video telling your future customers a little bit
							about yourself, what you specialise in and why you choose Suav!
						</p>
						<Dialog>
							<DialogTrigger
								asChild
								className='flex items-center justify-center p-px border shadow-md rounded-md cursor-pointer'
							>
								<Button className='w-44'>Let&apos;s get Started</Button>
							</DialogTrigger>
							<DialogContent className='sm:max-w-[450px] w-full max-w-[300px] bg-white'>
								<DialogHeader>
									<DialogTitle>Edit Profile Photo</DialogTitle>
								</DialogHeader>
								<div className='grid gap-4 py-4 grid-cols-3'>
									<div className='bg-blue-500 bg-opacity-20 rounded-lg h-32 w-32 col-span-3 sm:col-span-1 relative'>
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
									{/* <Button type='submit'>Save changes</Button> */}
									<Button
										className=''
										disabled={isLoading}
										type='submit'
										// onClick={uploadVideo}
									>
										{isLoading ? (
											<>
												<Loader2 className='mr-2 h-4 w-4 animate-spin' />
												Please wait
											</>
										) : (
											'Save Changes'
										)}
									</Button>
								</DialogFooter>
							</DialogContent>
						</Dialog>
					</div>
				</div>
			</div>
		</div>
	);
}
