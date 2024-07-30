import React, { FC, ReactNode } from 'react';
import clsx from 'clsx';
import Image from 'next/image';
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from '@/components/dialog';
import MaximizeImages from './MaximizeImages';

const ImageGallery: FC<{ images: string[] }> = ({ images }) => {
	const imagesLength = images.length;

	const galleryStyles = () => {
		if (imagesLength === 1) {
			return `grid gap-0`;
		} else if (imagesLength === 2 || imagesLength === 3) {
			return `grid gap-2 grid-cols-6 grid-rows-4`;
		} else if (imagesLength >= 4) {
			return `grid gap-2 grid-cols-7 grid-rows-4`;
		} else {
			return `grid gap-2`;
		}
	};

	return (
		<>
			<Dialog>
				<DialogTrigger asChild>
					<div
						className={`h-96 max-h-96 w-full overflow-hidden md:transition-all md:grid gap-2 block ${galleryStyles()}`}
					>
						{images.map((image, index) => (
							<GridImageContainer
								key={index}
								imagesLength={images.length}
								imageNumber={index + 1}
							>
								<Image
									alt={`image ${index + 1}`}
									src={image}
									fill
									loading='lazy'
									sizes='100%'
									objectFit='cover'
								/>
							</GridImageContainer>
						))}

						{images.length > 4 ? (
							<div className='cursor-pointer absolute bottom-5 right-5 rounded-lg font-semibold p-4 bg-white text-[#00bfcc]'>
								+{imagesLength - 4}{' '}
								{imagesLength - 4 === 1 ? 'Photo' : "Photo's"}
							</div>
						) : null}
					</div>
				</DialogTrigger>

				<DialogContent className='bg-white w-full'>
					<MaximizeImages images={images} />
				</DialogContent>
			</Dialog>
		</>
	);
};

export default ImageGallery;

const getGridArea = (imageNumber: number, imagesLength: number) => {
	if (imagesLength >= 4) {
		switch (imageNumber) {
			case 1:
				return '1 / 1 / 5 / 4';
			case 2:
				return '1 / 4 / 3 / 6';
			case 3:
				return '3 / 4 / 5 / 6';
			case 4:
				return '1 / 6 / 5 / 8';
			default:
				return '';
		}
	} else if (imagesLength === 3) {
		switch (imageNumber) {
			case 1:
				return '1 / 1 / 5 / 5';
			case 2:
				return '1 / 5 / 3 / 7';
			case 3:
				return '3 / 5 / 5 / 7';
			default:
				return '';
		}
	} else if (imagesLength === 2) {
		switch (imageNumber) {
			case 1:
				return '1 / 1 / 5 / 4';
			case 2:
				return '1 / 4 / 5 / 7';
			default:
				return '';
		}
	} else {
		return '1 / 1 / 5 / 7';
	}
};

const GridImageContainer = ({
	imagesLength,
	imageNumber,
	children,
}: {
	imagesLength: number;
	imageNumber: number;
	children: ReactNode;
}) => {
	const gridArea = getGridArea(imageNumber, imagesLength);

	return (
		<div
			className={clsx('relative overflow-hidden rounded-lg')}
			style={{ gridArea: gridArea }}
		>
			{children}
		</div>
	);
};
