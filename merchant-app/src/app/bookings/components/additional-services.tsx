import React from 'react';
import { Icon } from '@iconify/react';

export function AdditionalServices() {
	return (
		<div className='flex h-full w-full flex-col items-center p-4'>
			<div className='border rounded-lg w-full px-4 space-y-2 xl:px-6 xl:space-y-4 py-2 xl:py-4'>
				<p className='text-center font-semibold'>Other Services</p>
				<div className='border-b ' />
				<div className='flex flex-col space-y-2 xl:space-y-4'>
					{[
						{ name: 'Service 1', price: '$ Price' },
						{ name: 'Service 2', price: '$ Price' },
						{ name: 'Service 3', price: '$ Price' },
						{ name: 'Service 4', price: '$ Price' },
					].map((service, index) => (
						<div className='flex justify-between' key={index}>
							<p className='font-semibold lg:text-sm xl:text-base'>
								{service.name}
							</p>
							<p className='text-sm text-gray-600'>{service.price}</p>
						</div>
					))}
				</div>

				<p className='flex items-center space-x-2 justify-center w-full text-xs xl:text-base font-semibold text-[#00bfcc] cursor-pointer'>
					View All
					<span>
						<Icon icon='iconamoon:arrow-right-2' height='16' width='16' />
					</span>
				</p>
			</div>
		</div>
	);
}
