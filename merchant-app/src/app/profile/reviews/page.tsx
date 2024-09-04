import React from 'react';
import { ReviewsTable } from './components/reviews-table';
import { columns } from './components/columns';

export type Review = {
	name: string;
	review: string;
	service: string;
	images: string[];
	rating: number;
	published: boolean;
};

export const reviews: Review[] = [
	{
		name: 'Alice Johnson',
		review:
			"The service was exceptional! The staff was friendly and the atmosphere was relaxing. I'll definitely be coming back.",
		service: 'Full Body Massage',
		images: ['image1.jpg', 'image2.jpg'],
		rating: 5,
		published: true,
	},
	{
		name: 'Michael Smith',
		review:
			'Good service overall, but the waiting time was longer than expected. The results were worth it, though.',
		service: 'Haircut and Styling',
		images: ['image3.jpg'],
		rating: 4,
		published: true,
	},
	{
		name: 'Sophia Lee',
		review:
			"The facial treatment was just okay. My skin didn't feel much different afterward. I expected better results for the price.",
		service: 'Facial Treatment',
		images: [],
		rating: 3,
		published: true,
	},
	{
		name: 'David Brown',
		review:
			"Unfortunately, I didn't have a great experience. The appointment was rushed, and the staff seemed distracted.",
		service: 'Manicure',
		images: ['image4.jpg'],
		rating: 2,
		published: true,
	},
	{
		name: 'Emma Wilson',
		review:
			'Amazing experience! The therapist was very professional and the environment was calming. Highly recommend!',
		service: 'Aromatherapy',
		images: ['image5.jpg', 'image6.jpg'],
		rating: 5,
		published: true,
	},
];

export default function ReviewsPage() {
	return (
		<div className='w-full py-2'>
			{/* <span className='font-bold text-4xl'>Reviews</span> */}
			<ReviewsTable columns={columns} data={reviews} />
		</div>
	);
}
