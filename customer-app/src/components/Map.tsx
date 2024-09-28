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
				version: 'quarterly',
			});
			const { Map } = await loader.importLibrary('maps');

			const { Marker } = (await loader.importLibrary(
				'marker'
			)) as google.maps.MarkerLibrary;

			const map = new Map(mapRef.current as HTMLDivElement, {
				zoom: 10,
				mapId: 'NEXT_MAPS_TUTS',
			});

			const bounds = new google.maps.LatLngBounds();

			// Create markers for each service
			services.forEach((service) => {
				if (service.owner.location.coordinates) {
					const position = {
						lat: service.owner.location.coordinates.latitude,
						lng: service.owner.location.coordinates.longitude,
					};

					const marker = new Marker({
						map: map,
						position: position,
						title: `${service.service_name} by ${service.owner.name}`,
					});

					bounds.extend(position);
				}
			});

			// Fit the map to the bounds
			map.fitBounds(bounds);

			// Optionally, you can add a slight zoom out to ensure all markers are visible
			if (map) {
				map.setZoom((map.getZoom() ?? 0) - 1);
			}
		};

		initializeMap();
	}, [services]);

	return <div className='h-full' ref={mapRef} />;
}
