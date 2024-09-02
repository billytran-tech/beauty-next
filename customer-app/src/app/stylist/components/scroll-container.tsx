'use client';
import React from 'react';
import { Icon } from '@iconify/react';
import { ScrollContainer } from 'react-indiana-drag-scroll';
import styles from './scroll.module.css';
import 'react-indiana-drag-scroll/dist/style.css';

export default function ScrollableContainer() {
	return (
		<div className='w-full relative hover:cursor-grab'>
			<ScrollContainer
				hideScrollbars={false}
				className={styles.RightSideSliderWrapper}
			>
				<ProductContent />
				<ProductContent />
				<ProductContent />
			</ScrollContainer>
		</div>
	);
}

const ProductContent = () => {
	return (
		<div className='w-full bg-white max-w-96 min-w-96'>
			<div className='h-52 rounded-xl bg-gray-300'></div>
			<div className='h-24 p-4 space-y-2'>
				<p className=''>Service Name</p>
				<div className='flex items-center justify-between text-gray-400 text-xs'>
					<p className='flex space-x-px'>
						<Icon
							className='text-[#00bfcc]'
							icon='svg-spinners:clock'
							width='16'
							height='16'
						/>{' '}
						<span>Duration</span>
					</p>
					<p className='flex space-x-px'>
						<Icon
							className='text-[#00bfcc]'
							icon='tdesign:location'
							width='16'
							height='16'
						/>{' '}
						<span>Where</span>
					</p>
					<p className='flex space-x-px'>
						<Icon
							className='text-[#00bfcc]'
							icon='ph:paint-brush'
							width='16'
							height='16'
						/>{' '}
						<span>Special Requests</span>
					</p>
				</div>
				<p className='text-sm font-semibold'>$ Price</p>
			</div>
		</div>
	);
};
