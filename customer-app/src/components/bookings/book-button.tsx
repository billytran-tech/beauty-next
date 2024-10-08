// 'use client';
import React from 'react';
import { getPossibleStartTimes } from '@/lib/utils';
// import DateTimeSelector from './time-selection';
import BookingData from './booking-data';

interface ServiceObject {
	_id: string;
	service_name: string;
	duration_minutes: number;
	out_call: boolean;
	description: string;
	owner: {
		username: string;
		name: string;
		profile_picture_url: string | undefined;
		profession: string;
		location: {
			country: {
				name: string;
				code: string;
				dialing_code: string;
				currency: {
					code: string;
					symbol: string;
					name: string;
				};
			};
			city: string;
			street_address: string;
			coordinates?: {
				longitude: number;
				latitude: number;
			};
		};
	};
	images: string[];
	price: {
		amount: string;
		currency: {
			code: string;
			symbol: string;
			name: string;
		};
	};
}

async function BookButton({ service }: { service: ServiceObject }) {
	// const [availability, setAvailability] = useState<any[]>([]);
	// const [isLoading, setIsLoading] = useState(true);

	const availability = await getPossibleStartTimes(
		new Date(),
		service.owner.username,
		service.duration_minutes
	);

	// useEffect(() => {
	// 	const fetchAvailability = async () => {
	// 	  try {
	// 		const times = await getPossibleStartTimes(
	// 		  new Date('2025-10-07'),
	// 		  'suavbarber',
	// 		  45
	// 		);
	// 		setAvailability(times);
	// 		console.log(times, 'times')
	// 	  } catch (error) {
	// 		console.error('Error fetching availability:', error);
	// 	  }
	// 	};

	// 	fetchAvailability();
	//   }, [service.owner.username, service.duration_minutes]);

	return <BookingData availability={availability} service={service} />;
}

export default BookButton;
