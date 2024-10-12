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

			const { InfoWindow } = (await loader.importLibrary(
				'maps'
			)) as google.maps.MapsLibrary;

			const map = new Map(mapRef.current as HTMLDivElement, {
				zoom: 10,
				mapId: 'NEXT_MAPS_TUTS',
			});

			const bounds = new google.maps.LatLngBounds();
			const infoWindow = new InfoWindow({
				disableAutoPan: true,
			});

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
						// icon: {
						// 	path: '/images/SuavMarkerIcon.png',
						// 	// fillColor: '#000000',
						// 	// fillOpacity: 1,
						// 	// strokeWeight: 0,
						// 	scale: 8,
						// },
					});

					bounds.extend(position);

					// Add hover event listener
					marker.addListener('mouseover', () => {
						const content = `
							<div style="background-color: white; padding: 8px; border-radius: 4px; box-shadow: 0 2px 6px rgba(0,0,0,0.3); font-family: Arial, sans-serif;">
								<div style="font-weight: bold; margin-bottom: 4px;">${service.service_name}</div>
								<div>by ${service.owner.name}</div>
							</div>
							`;

						infoWindow.setContent(content);
						infoWindow.open(map, marker);

						setTimeout(() => {
							const closeButtons = document.querySelectorAll(
								'.gm-ui-hover-effect'
							);
							closeButtons.forEach(
								(button) => ((button as HTMLElement).style.display = 'none')
							);
						}, 10);
					});

					marker.addListener('mouseout', () => {
						infoWindow.close();
					});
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
