'use client';

import React, { Key} from 'react';
import { ColumnDef } from '@tanstack/react-table';
import Image from 'next/image';
import { Switch } from '@/components/switch';
import { toast } from 'sonner';
import { Eye, PackageOpen, Star } from 'lucide-react';
// import { Badge } from '@/components/badge';

export type Review = {
	name: string;
	review: string;
	service: string;
	images: string[];
	rating: number;
	published: boolean;
};

import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
  } from "@/components/dialog"

import { Button, buttonVariants } from '@/components/button';

const getStars = (numberOfStars: number) => {
	const stars = []
	for(let i=0; i<5; i++) {
		if (i<numberOfStars) {
			stars.push(<Star className='w-5 h-5 text-[#E8BB1E]' fill='#E8BB1E'/>)
		} else {
			stars.push(<Star className='w-5 h-5 text-[#C3C6CD]' fill='#C3C6CD'/>)
		}
	}
	return stars
}
export const columns: ColumnDef<Review>[] = [
	{
		accessorKey: 'name',
		header: 'Customer Name',
		cell: ({ row }) => {
			return (
				<div className='text-[#475467] font-medium'>{row.getValue('name')}</div>
			);
		},
	},
	{
		accessorKey: 'review',
		header: 'Customer Emotions',
		cell: ({ row }) => {
			return <div className='max-w-[500px]'>{row.getValue('review')}</div>;
		},
	},
	{
		accessorKey: 'service',
		header: 'Service',
	},
	{
		accessorKey: 'images',
		header: 'Images',
		cell: ({ row }) => {
			const images = row.getValue('images') as string[];
			// console.log(images.length, 'NUMBER OF IMAGES IN ROW');
			return (
				<div className='relative flex space-x-2 h-12 w-[165px]'>
					{images.map((image, idx: Key | null | undefined) => {
						return (
							<div
								key={idx}
								className='bg-blue-300 w-12 h-12 rounded-lg relative'
							>
								<div className='absolute w-full h-full'>
									<Image
										src={image}
										alt=''
										fill
										style={{
											objectFit: 'cover',
										}}
										className='rounded-lg border '
									/>
								</div>
							</div>
						);
					})}
				</div>
			);
		},
	},
	{
		accessorKey: 'rating',
		header: 'Ratings',
		cell: ({row}) => {
			const numberOfStars:number = row.getValue('rating');
			const stars = []
			for(let i=0; i<5; i++) {
				if (i<numberOfStars) {
					stars.push(<Star className='w-4 h-4 text-[#E8BB1E]' fill='#E8BB1E'/>)
				} else {
					stars.push(<Star className='w-4 h-4 text-[#C3C6CD]' fill='#C3C6CD'/>)
				}
			}
			return (
				<div className='flex items-center space-x-1'>
					{stars}
				</div>
			)
		}
	},
	{
		accessorKey: 'published',
		header: 'Review Status',
		cell: ({ row }) => {
			const published: boolean = row.getValue('published');
			return (
				<div className='flex items-center space-x-3'>
					<Switch checked={published} onCheckedChange={()=>toast.error('Action Not Allowed', {
						description: 'Update Function Not Implemented.'
					})}/>
					<span className={`text-xs py-px px-2 rounded-lg ${published ? 'text-[#027A48] bg-[#ECFDF3]' : 'text-[#667085]'}`}>{published ? 'Published' : 'Hidden'}</span>
				</div>
			);
		},
	},
	{
		id: "actions",
		cell: ({ row }) => {
		  const review = row.original
		  return (
			<Dialog>
				<DialogTrigger className='h-8 w-8 p-0 bg-[#00bfcc] flex items-center justify-center rounded-lg shadow-md text-white'>
					<Eye className="h-4 w-4" />
				</DialogTrigger>
				<DialogContent className='bg-white'>
					<DialogHeader>
						<DialogTitle className='font-semibold text-[#3b3c4b]'>Detailed view Review</DialogTitle>
					</DialogHeader>
					<div className='flex w-[700px] space-x-4'>
						<div className='w-3/4 space-y-4'>
							<div className='w-full grid grid-cols-5 gap-2 '>
								<p className='col-span-1 flex justify-between text-[#475467] text-nowrap'>Name<span>:</span></p>  <p className='col-span-4 text-[#3B3C4B]'>{review.name}</p>
								<p className='col-span-1 flex justify-between text-[#475467] text-nowrap'>Service<span>:</span></p>  <p className='col-span-4 text-[#3B3C4B]'>{review.service}</p>
								<p className='col-span-1 flex justify-between text-[#475467] text-nowrap'>Booked On<span>:</span></p>  <p className='col-span-4 text-[#3B3C4B]'>Missing Date Property</p>
								<p className='col-span-1 flex justify-between text-[#475467] text-nowrap'>Feedback<span>:</span></p>  <p className='col-span-4 text-[#3B3C4B]'>{review.review}</p>
							</div>
							<div className='bg-[#f2f4f6] w-full h-40 rounded-lg flex items-center justify-center'>
								<span className='font-semibold text-xl'>Images go here!</span>
							</div>
						</div>
						<div className='w-1/4 bg-[#F2F4F6] flex flex-col items-center justify-center rounded-lg space-y-4 p-2 text-[#3B3C4B] '>
							<div className='w-full items-center flex flex-col justify-center space-y-1'>
								<p>Overall Rating</p>
								<span className='flex items-center space-x-1'>
									{getStars(review.rating)}
								</span>
							</div>

							<div className='w-full items-center flex flex-col justify-center space-y-1'>
								<p>Hygiene</p>
								<span className='flex items-center space-x-1'>
									{getStars(review.rating)}
								</span>
							</div>

							<div className='w-full items-center flex flex-col justify-center space-y-1'>
								<p>Punctuality</p>
								<span className='flex items-center space-x-1'>
									{getStars(review.rating)}
								</span>
							</div>

							<div className='w-full items-center flex flex-col justify-center space-y-1'>
								<p>Service Quality</p>
								<span className='flex items-center space-x-1'>
									{getStars(review.rating)}
								</span>
							</div>
						</div>
					</div>
				</DialogContent>
			</Dialog>

			
		  )
		},
	  },
	
	// }
];
