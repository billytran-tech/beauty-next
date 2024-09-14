import React from 'react';
import Image from 'next/image';

export function SuavPartnerships() {
	return (
		<section className='space-y-2 flex items-center justify-center flex-col'>
			<div
				style={{
					display: 'flex',
					justifyContent: 'center',
					alignItems: 'center',
					gap: '3.75rem',
					alignSelf: 'stretch',
				}}
			>
				<Image
					src='/images/msftsfh.png'
					layout='intrinsic'
					alt='Microsoft Startup Founders Hub Logo'
					height={100}
					width={200}
				/>
			</div>

			<p className='font-semibold text-xl'>
				Member of Microsoft Startup Founders Hub
			</p>
		</section>
	);
}
