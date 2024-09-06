import React from 'react';
import { ReviewsTable } from './components/reviews-table';
import { columns } from './components/columns';
import Image from 'next/image';
import { reviewsData } from './components/data';

type Review = {
	name: string;
	review: string;
	service: string;
	images: string[];
	rating: number;
	published: boolean;
	reviewDate: string; // Adding the new reviewDate field as a string (ISO date format)
};

// const reviews: Review[] = [
// 	{
// 		name: 'Alice Johnson',
// 		review:
// 			"The service was exceptional! The staff was friendly and the atmosphere was relaxing. I'll definitely be coming back.",
// 		service: 'Full Body Massage',
// 		images: ['image1.jpg', 'image2.jpg'],
// 		rating: 5,
// 		published: true,
// 	},
// 	{
// 		name: 'Michael Smith',
// 		review:
// 			'Good service overall, but the waiting time was longer than expected. The results were worth it, though.',
// 		service: 'Haircut and Styling',
// 		images: ['image3.jpg'],
// 		rating: 4,
// 		published: true,
// 	},
// 	{
// 		name: 'Sophia Lee',
// 		review:
// 			"The facial treatment was just okay. My skin didn't feel much different afterward. I expected better results for the price.",
// 		service: 'Facial Treatment',
// 		images: [],
// 		rating: 3,
// 		published: true,
// 	},
// 	{
// 		name: 'David Brown',
// 		review:
// 			"Unfortunately, I didn't have a great experience. The appointment was rushed, and the staff seemed distracted.",
// 		service: 'Manicure',
// 		images: ['image4.jpg'],
// 		rating: 2,
// 		published: true,
// 	},
// 	{
// 		name: 'Emma Wilson',
// 		review:
// 			'Amazing experience! The therapist was very professional and the environment was calming. Highly recommend!',
// 		service: 'Aromatherapy',
// 		images: ['image5.jpg', 'image6.jpg'],
// 		rating: 5,
// 		published: true,
// 	},
// ];



export default function ReviewsPage() {
	const reviews = reviewsData;
	return (
		<div className='h-[calc(100vh-200px)] p-2'>
			{reviews.length > 0 ? (
				<ReviewsTable columns={columns} data={reviews} />
			) : (
				<div className='h-full border border-black flex items-center justify-center '>
					<div className='flex md:flex-row flex-col space-x-6 rounded-xl  p-3 shadow-xl -mt-32 h-fit'>
						<div className='flex flex-col space-y-4'>
							<Image
								src='/images/undraw_empty_re_opql.png'
								width={300}
								height={300}
								alt='Picture of the author'
							/>
						</div>
						<div className=' flex flex-col justify-center'>
							<p className='font-semibold text-xl'>No Reviews Yet</p>
							<p className='md:w-96 w-full'>
								Once your customer&apos;s leave a review, you&apos;ll be able to see it
								here. You can also choose which reviews you to hide and which
								ones to keep public.
							</p>
						</div>
					</div>
				</div>
			)}
		</div>
	);
}
