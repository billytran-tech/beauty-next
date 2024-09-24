'use client';
import React, { FC } from 'react';
//@ts-ignore
import { Splide, SplideSlide } from '@splidejs/react-splide';
import '@splidejs/splide/dist/css/themes/splide-default.min.css';
import Image from 'next/image';

interface ImageSliderProps {
	images: string[];
}

const ImageSlider: FC<ImageSliderProps> = ({ images }) => {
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
