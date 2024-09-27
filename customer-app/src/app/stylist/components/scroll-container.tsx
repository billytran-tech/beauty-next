'use client';
import React from 'react';
import { Icon } from '@iconify/react';
import { ScrollContainer } from 'react-indiana-drag-scroll';
import styles from './scroll.module.css';
import 'react-indiana-drag-scroll/dist/style.css';
import ImageSlider from '@/components/image-slider';
import Link from 'next/link';
interface Currency {
	code: string;
	symbol: string;
	name: string;
}

interface Price {
	amount: string;
	currency: Currency;
}

interface Service {
	_id: string;
	service_name: string;
	duration_minutes: number;
	out_call: boolean;
	images: string[];
	price: Price;
}
export default function ScrollableContainer({
	products,
}: {
	products: Service[];
}) {
	return (
		<div className='w-full relative hover:cursor-grab'>
			<ScrollContainer
				hideScrollbars={false}
				className={styles.RightSideSliderWrapper}
			>
				{products.map((item, idx) => {
					return <ProductContent key={idx} product={item} />;
				})}
			</ScrollContainer>
		</div>
	);
}

const ProductContent = ({ product }: { product: Service }) => {
	return (
		<div className='w-full bg-white max-w-96 min-w-96'>
			<div className='h-64 rounded-xl bg-gray-300 overflow-clip'>
				<ImageSlider images={product.images} />
			</div>
			<div className='h-24 p-4 space-y-2'>
				<Link
					href={`/product/${product._id}`}
					className='hover:underline hover:text-[#00bfcc]'
				>
					{product.service_name}
				</Link>
				<div className='flex items-center justify-between text-gray-400 text-xs'>
					<p className='flex space-x-px'>
						<Icon
							className='text-[#00bfcc]'
							icon='svg-spinners:clock'
							width='16'
							height='16'
						/>{' '}
						<span>{product.duration_minutes} mins</span>
					</p>
					<p className='flex space-x-px'>
						<Icon
							className='text-[#00bfcc]'
							icon='tdesign:location'
							width='16'
							height='16'
						/>{' '}
						<span> </span>
					</p>
					{/* <p className='flex space-x-px'>
						<Icon
							className='text-[#00bfcc]'
							icon='ph:paint-brush'
							width='16'
							height='16'
						/>{' '}
						<span>Special Requests</span>
					</p> */}
				</div>
				<p className='text-sm font-semibold'>
					{product.price.currency.symbol} {product.price.amount}
				</p>
			</div>
		</div>
	);
};
