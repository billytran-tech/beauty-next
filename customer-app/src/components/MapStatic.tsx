'use client';

import React, { useEffect } from 'react';
import { Loader } from '@googlemaps/js-api-loader';

interface Coordinates {
	latitude: number;
	longitude: number;
}

interface ProfileGoogleMapsProps {
	location: Coordinates;
}

export default function ProfileGoogleMaps({
	location,
}: ProfileGoogleMapsProps) {
	const mapRef = React.useRef<HTMLDivElement>(null);

	useEffect(() => {
		const initializeMap = async () => {
			const loader = new Loader({
				apiKey: process.env.GOOGLE_MAPS_KEY as string,
				version: 'quarterly',
			});
			const { Map } = await loader.importLibrary('maps');

			const locationInMap = {
				lat: location.latitude,
				lng: location.longitude,
			};

			// MARKER
			const { Marker } = (await loader.importLibrary(
				'marker'
			)) as google.maps.MarkerLibrary;

			const options: google.maps.MapOptions = {
				center: locationInMap,
				zoom: 15,
				mapId: 'NEXT_MAPS_TUTS',
			};

			const map = new Map(mapRef.current as HTMLDivElement, options);

			// add the marker in the map
			new Marker({
				map: map,
				position: locationInMap,
			});
		};

		initializeMap();
	}, [location]);

	return <div className='h-full' ref={mapRef} />;
}
