'use client';
import React from 'react';
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from '@/components/dialog';
import { Button } from '@/components/button';

export function HomePageCallToAction() {
	return (
		<Dialog>
			<DialogTrigger asChild>
				<Button variant='suav' className='w-full h-12 md:w-56'>
					Get Early Access
				</Button>
			</DialogTrigger>
			<DialogContent className='sm:max-w-[720px] bg-white border-none shadow-none'>
				<DialogHeader>
					{/* <DialogTitle>Video Player</DialogTitle> */}
				</DialogHeader>
				<div className='space-y-4'>
					<div className='border border-gray-500 rounded-lg'>
						<p className='font-semibold'>Send us your details directly</p>
						<p>Email:</p>
						<p>Country:</p>
						<p>What do you do:?</p>
					</div>
					<div className='border border-gray-500 rounded-lg'>
						Send us a message in our WhatsApp Community Channel.
					</div>
					<div className='border border-gray-500 rounded-lg'>
						Join our community discord server
					</div>
				</div>
			</DialogContent>
		</Dialog>
	);
}

// 1. Send Us Your Details Directly
// 2. On WhatsApp Join the Community and Send a Message #EarlyAccessRequest, and you will be added to our waitlist.
// 3. Join the community discord where you can directly engage in conversations about new features and contribute to ensuring Suav Beauty is building the features you want.
