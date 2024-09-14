import React from 'react';
import styles from './merchant.module.css';

export function MerchantCategories() {
	return (
		<section className='bg-[#00becc19] -ml-5 xl:-ml-28 2xl:-ml-60 w-screen  space-y-4 lg:space-y-6 gap-5 flex flex-col items-center justify-center pt-12'>
			<p className='font-semibold text-xl self-stretch sm:text-2xl lg:text-3xl text-center'>
				Post your talent for millions of people to see{' '}
			</p>
			<div className='grid grid-cols-4 gap-5 overflow-scroll md:gap-10'>
				{categories.map((item, idx) => {
					return (
						<div
							key={idx}
							className='h-12 w-24 md:w-40 bg-white rounded-lg text-[#00bfcc] hover:text-white hover:bg-[#00bfcc] cursor-pointer shadow-md flex items-center justify-center'
						>
							{item}
						</div>
					);
				})}
			</div>

			<div className={styles.SuavBranding}>
				<div className={styles.content}>
					<p className={styles.SuavBrandingTextFilled}>suav</p>
					<p className={styles.SuavBrandingTextOutlined}>suav</p>
					<p className={styles.SuavBrandingTextFilled}>suav</p>
					<p className={styles.SuavBrandingTextOutlined}>suav</p>
					<p className={styles.SuavBrandingTextFilled}>suav</p>
					<p className={styles.SuavBrandingTextOutlined}>suav</p>
					<p className={styles.SuavBrandingTextFilled}>suav</p>
					<p className={styles.SuavBrandingTextOutlined}>suav</p>
					<p className={styles.SuavBrandingTextFilled}>suav</p>
					<p className={styles.SuavBrandingTextOutlined}>suav</p>
				</div>
			</div>
		</section>
	);
}

const categories = [
	'Nail art',
	'Hair',
	'Lashes',
	'Makeup',
	'Barbers',
	'Skin Care',
	'Piercings',
	"Tattoo's",
];
