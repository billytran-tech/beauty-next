import React from 'react';
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from '@/components/dialog';
import { Button } from '@/components/button';
import { Icon } from '@iconify/react';
import Image from 'next/image';

function BookButton({ service_id }: { service_id: string }) {
	return (
		<Dialog>
			<DialogTrigger asChild>
				<Button className='w-1/2 space-x-2'>
					<Icon
						className='text-white'
						icon='lucide:calendar'
						width='16'
						height='16'
					/>
					<span>Book</span>
				</Button>
			</DialogTrigger>
			<DialogContent className='sm:max-w-[425px] bg-white'>
				<div className='h-full flex items-center justify-center '>
					<div className=' flex flex-col space-y-4'>
						<Image
							src='/images/unavailable.png'
							width={250}
							height={250}
							alt='Picture of the author'
						/>
					</div>
				</div>
				<p className='font-semibold text-lg md:text-xl'>
					This Stylist is Currently Not Available
				</p>
				<DialogFooter>
					<DialogClose asChild>
						<Button type='button'>Close</Button>
					</DialogClose>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}

export default BookButton;
