'use client';
import React from 'react';
import { OVERVIEW_NAV } from '@/constants';
import BasicInfoForm from '@/components/merchant/forms/basic-info-form';
import ContactForm from '@/components/merchant/forms/contact-form';
import LocationInputsForm from '@/components/merchant/forms/location-form';
import styles from './page.module.css';

export default function ProfilePage() {
	const handleSectionClick = (sectionId: string) => {
		// Smooth scroll to the clicked section
		const element = document.getElementById(sectionId);
		if (element) {
			const offsetTop = element.offsetTop - 120;
			window.scrollTo({ top: offsetTop, behavior: 'smooth' });
		}
	};
	return (
		<div className='flex p-5'>
			<div className={styles.Sidebar}>
				{OVERVIEW_NAV.map((item) => (
					<div className={styles.NavItem} key={item.href}>
						<button
							// href={item.href}
							className={styles.NavItemText}
							onClick={() => handleSectionClick(item.id)}
						>
							{item.title}
						</button>
					</div>
				))}
			</div>

			<div className='ml-[150px] flex-1'>
				<BasicInfoForm />
				<ContactForm />
				<LocationInputsForm />
			</div>
		</div>
	);
}
