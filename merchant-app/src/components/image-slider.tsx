'use client';
import React, { FC } from 'react';
//@ts-ignore
import { Splide, SplideSlide } from '@splidejs/react-splide';
import '@splidejs/splide/dist/css/themes/splide-default.min.css';
import Image from 'next/image';

const images = [
	'https://suavmedia.blob.core.windows.net/suav-media-uploads/650440dda16c0afdb169daff/services/SB2023091512380020aab913Haircut1.jpg',
	'https://suavmedia.blob.core.windows.net/suav-media-uploads/650440dda16c0afdb169daff/services/SB202309151238000a552a5eHaircut2.jpg',
	'https://suavmedia.blob.core.windows.net/suav-media-uploads/650440dda16c0afdb169daff/services/SB20230915123801dcba1e80Haircut3.jpg',
	'https://suavmedia.blob.core.windows.net/suav-media-uploads/650440dda16c0afdb169daff/services/SB2023091512380163c292ceHaircut4.jpg',
];

const ImageSlider: FC = () => {
	return (
		<Splide
			options={{
				type: 'slide',
				rewind: true,
				rewindSpeed: 2000,
				pagination: true,
				arrows: true,
			}}
		>
			{images.map((image, i) => (
				<SplideSlide key={i}>
					<div
						className='relative w-full min-h-52 '
						onClick={(e: any) => {
							e.preventDefault();
							e.stopPropagation();
						}}
					>
						<Image
							src={image}
							alt={`image-${i}`}
							sizes='100%'
							fill
							priority
							style={{
								objectFit: 'cover',
							}}
						/>
					</div>
				</SplideSlide>
			))}
		</Splide>
	);
};

export default ImageSlider;
