export type Review = {
	name: string;
	review: string;
	service: string;
	images: string[];
	rating: number;
	published: boolean;
	reviewDate: string; // Adding the new reviewDate field as a string (ISO date format)
};



export const reviewsData: Review[] = [
	{
		name: 'Alice Johnson',
		review:
			"The service was exceptional! The staff was friendly and the atmosphere was relaxing. I'll definitely be coming back.",
		service: 'Full Body Massage',
		images: ['/images/SBH1.png', '/images/SBH2.png'],
		rating: 5,
		published: true,
		reviewDate: '2024-08-15', // Example date
	},
	{
		name: 'Michael Smith',
		review:
			'Good service overall, but the waiting time was longer than expected. The results were worth it, though.',
		service: 'Haircut and Styling',
		images: ['/images/image3.jpg'],
		rating: 4,
		published: true,
		reviewDate: '2024-08-18', // Example date
	},
	{
		name: 'Sophia Lee',
		review:
			"The facial treatment was just okay. My skin didn't feel much different afterward. I expected better results for the price.",
		service: 'Facial Treatment',
		images: [],
		rating: 3,
		published: true,
		reviewDate: '2024-08-20', // Example date
	},
	{
		name: 'David Brown',
		review:
			"Unfortunately, I didn't have a great experience. The appointment was rushed, and the staff seemed distracted.",
		service: 'Manicure',
		images: ['/images/image4.jpg'],
		rating: 2,
		published: false,
		reviewDate: '2024-08-22', // Example date
	},
	{
		name: 'Emma Wilson',
		review:
			'Amazing experience! The therapist was very professional and the environment was calming. Highly recommend!',
		service: 'Aromatherapy',
		images: ['/images/image5.jpg', '/images/image6.jpg'],
		rating: 5,
		published: true,
		reviewDate: '2024-08-25', // Example date
	},
];