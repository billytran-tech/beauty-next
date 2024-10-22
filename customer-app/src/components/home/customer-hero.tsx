import React from 'react';
import { Button } from '@/components/button';
import VideoPlayerDialog from '@/components/video-player-dialog';
import Image from 'next/image';
import { HomePageCallToAction } from './call-to-action';
import Link from 'next/link';
import styles from './customer.module.css';

export function CustomerHero() {
	return (
		<section className='space-y-4 md:grid md:grid-cols-2 gap-5 md:space-y-0 '>
			{/* H1 Tag */}
			<div className='space-y-4 lg:space-y-6 md:min-h-72 flex flex-col justify-between'>
				<h1 className='font-semibold text-xl self-stretch text-[#3b3c4b] sm:text-3xl lg:text-4xl max-w-[500px]'>
					The App designed for you to find top stylists near you.
				</h1>

				{/* p Tag */}
				<p className='self-stretch text-[#3b3c4b] sm:text-lg lg:text-xl'>
					Forget the old ways,.
					<b className='text-[#f971ff]'>
						You can find the finest stylists
					</b>. <br />
					Right here, Right now.
				</p>

				<div className='flex flex-col space-y-3 sm:flex-row sm:space-y-0 sm:space-x-4'>
					<Button
						asChild
						variant='suav'
						className='w-full h-12 md:w-56 space-x-2'
					>
						<Link href='/explore'>Explore Stylists</Link>
					</Button>
					<VideoPlayerDialog />
				</div>
			</div>

			<div className={styles.HeroGallery}>
				<div className={styles.leftColumn}>
					<Image
						src='/images/image1hero.png'
						alt='Left Image'
						fill
						style={{
							objectFit: 'cover',
						}}
					/>
				</div>
				<div className={styles.rightColumn}>
					<div className={styles.imageContainer}>
						<Image
							src='/images/image2hero.png'
							alt='Top Right Image'
							fill
							style={{
								objectFit: 'cover',
							}}
						/>
					</div>
					<div className={styles.imageContainer}>
						<Image
							src='/images/image3hero.png'
							alt='Middle Right Image'
							fill
							style={{
								objectFit: 'cover',
							}}
						/>
					</div>
					<div className={styles.imageContainer}>
						<Image
							src='/images/image4hero.png'
							alt='Bottom Right Image'
							fill
							style={{
								objectFit: 'cover',
							}}
						/>
					</div>
				</div>
			</div>

			<div className={styles.HeroRightGallery}>
				<div className={styles.leftColumn}>
					<Image
						src='/images/image1hero.png'
						alt='Left Image'
						fill
						style={{
							objectFit: 'cover',
						}}
					/>
				</div>
				<div className={styles.rightColumn}>
					<div className={styles.imageContainer}>
						<Image
							src='/images/image2hero.png'
							alt='Top Right Image'
							fill
							style={{
								objectFit: 'cover',
							}}
						/>
					</div>
					<div className={styles.imageContainer}>
						<Image
							src='/images/image3hero.png'
							alt='Middle Right Image'
							fill
							style={{
								objectFit: 'cover',
							}}
						/>
					</div>
					<div className={styles.imageContainer}>
						<Image
							src='/images/image4hero.png'
							alt='Bottom Right Image'
							fill
							style={{
								objectFit: 'cover',
							}}
						/>
					</div>
				</div>
			</div>

			<div className='relative min-h-[350px] sm:hidden'>
				<Image
					src='/images/image5hero.png'
					alt='World Map'
					// width={500}
					// height={150}
					// sizes='300px'
					fill
					style={{ objectFit: 'cover' }}
					className='rounded-md'
				/>
			</div>
		</section>
	);
}
