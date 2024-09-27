'use client';

import React, { useEffect } from 'react';
import { Loader } from '@googlemaps/js-api-loader';

interface ServiceObject {
	_id: string;
	service_name: string;
	owner: {
		name: string;
		location: {
			coordinates?: {
				longitude: number;
				latitude: number;
			};
		};
	};
}

interface GoogleMapsProps {
	services: ServiceObject[];
}

export default function GoogleMaps({ services }: GoogleMapsProps) {
	const mapRef = React.useRef<HTMLDivElement>(null);

	useEffect(() => {
		const initializeMap = async () => {
			const loader = new Loader({
				apiKey: process.env.GOOGLE_MAPS_KEY as string,
				version: 'quartely',
			});
			const { Map } = await loader.importLibrary('maps');

			const defaultLocation = {
				lat: 39.60128890889341,
				lng: -9.069839810859907,
			};

			const { Marker } = (await loader.importLibrary(
				'marker'
			)) as google.maps.MarkerLibrary;

			const options: google.maps.MapOptions = {
				center: defaultLocation,
				zoom: 10,
				mapId: 'NEXT_MAPS_TUTS',
			};

			const map = new Map(mapRef.current as HTMLDivElement, options);

			// Create markers for each service
			services.forEach((service) => {
				if (service.owner.location.coordinates) {
					const marker = new Marker({
						map: map,
						position: {
							lat: service.owner.location.coordinates.latitude,
							lng: service.owner.location.coordinates.longitude,
						},
						title: `${service.service_name} by ${service.owner.name}`,
					});

					// You can add an info window or other interactions here if needed
				}
			});
		};

		initializeMap();
	}, [services]);

	return <div className='h-full' ref={mapRef} />;
}
