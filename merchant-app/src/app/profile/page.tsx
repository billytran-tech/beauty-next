// 'use client';
import React from 'react';
import { OVERVIEW_NAV } from '@/constants';
import BasicInfoForm from '@/components/merchant/forms/basic-info-form';
// import ContactForm from '@/components/merchant/forms/contact-form';
import LocationInputsForm from '@/components/merchant/forms/location-form';
import styles from './page.module.css';
import { getMerchantProfile } from '../actions';

export default async function ProfilePage() {
	const profile_data_res = await getMerchantProfile();
	const profile_data = profile_data_res.message;

	const basic_info = {
		name: profile_data.name as string,
		username: profile_data.username as string,
		profession: profile_data.profession as string,
		bio: profile_data.bio as string,
	};

	const location_info = {
		street_address: profile_data.location.street_address,
		country: profile_data.location.country.name,
		city: profile_data.location.city,
	};

	return (
		<div className='flex p-5'>
			<div className={styles.Sidebar}>
				{OVERVIEW_NAV.map((item) => (
					<div className={styles.NavItem} key={item.href}>
						<button
							// href={item.href}
							className={styles.NavItemText}
							// onClick={() =>
							// 	toast.warning("These things don't work, yet. I'll fix it soon")
							// }
						>
							{item.title}
						</button>
					</div>
				))}
			</div>

			<div className='ml-[150px] flex-1'>
				<BasicInfoForm
					name={basic_info.name}
					username={basic_info.username}
					profession={basic_info.profession}
					bio={basic_info.bio}
				/>
				{/* <ContactForm /> */}
				<LocationInputsForm
					country={location_info.country}
					street_address={location_info.street_address}
					city={location_info.city}
				/>
			</div>
		</div>
	);
}
