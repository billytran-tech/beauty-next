import React from 'react';
import SuavLogo from './suav-logo';
import Link from 'next/link';
import { Icon } from '@iconify/react';
// import { Separator } from '@/components/separator';

export function Footer() {
	return (
		<footer className='bg-[#004B50] text-white p-4 pt-16 md:grid grid-cols-3 xl:px-24 2xl:px-56'>
			<div className='hidden md:block space-y-4'>
				<SuavLogo />
				<p>Tap into your beauty.</p>
				<div className='flex space-x-4 text-gray-400'>
					<Link href='https://www.facebook.com/suavbeauty' target='_blank'>
						<Icon icon='ri:facebook-fill' height='20' width='20' />
					</Link>
					<Link
						href='https://za.linkedin.com/company/suav-beauty'
						target='_blank'
					>
						<Icon icon='mdi:linkedin' height='20' width='20' />
					</Link>
				</div>
			</div>
			{FooterData.map((item, idx) => {
				return (
					<div key={idx} className='flex flex-col pb-5'>
						<p className='font-semibold'>{item.category}</p>

						{item.items.map((item, idx) => {
							return (
								<Link
									key={idx}
									className='text-sm text-gray-300'
									href={item.path}
								>
									{item.name}
								</Link>
							);
						})}
					</div>
				);
			})}
			<div className='border-b border-gray-400 my-4 md:hidden' />

			<div className='space-y-2 md:hidden'>
				<SuavLogo />
				<p>Tap into your beauty.</p>

				<div className='flex space-x-4 text-gray-400'>
					<Link href='https://www.facebook.com/suavbeauty' target='_blank'>
						<Icon icon='ri:facebook-fill' height='20' width='20' />
					</Link>
					<Link
						href='https://za.linkedin.com/company/suav-beauty'
						target='_blank'
					>
						<Icon icon='mdi:linkedin' height='20' width='20' />
					</Link>
				</div>
			</div>

			<div className='border-b border-gray-400 my-4 col-span-3' />

			<div className='space-y-2 text-xs md:col-span-3 md:flex md:space-y-0 md:space-x-8'>
				<p>© {new Date().getFullYear()} Suav Beauty. All Rights Reserved</p>

				<p>Johannesburg, South Africa</p>
				<p>Montreal, Canada</p>
			</div>
			<p className='col-span-3 text-xs my-2'>hello@suavbeauty.com</p>

			<div className='border-b border-gray-400 my-4 col-span-3' />

			<div className='col-span-3 space-y-4 md:flex md:space-y-0 md:space-x-8'>
				<div>
					<h3 className='font-medium text-lg self-stretch sm:text-xl lg:text-2xl'>
						South Africa
					</h3>
					<div className='text-sm'>
						<p>1st Floor Dainfern Square</p>
						<p>Cnr William Nicol & Broadacres</p>
						<p>Johannesburg, Gauteng</p>
						<p>South Africa</p>
					</div>
					<div className='text-sm'>
						<p>+27 68 338 7847</p>
					</div>
				</div>

				<div>
					<h3 className='font-medium text-lg self-stretch sm:text-xl lg:text-2xl'>
						Canada
					</h3>
					<div className='text-sm'>
						<p>1059 Aldea Avenue</p>
						<p>Ottawa, Ontario</p>
						<p>Canada</p>
						<p>K1H 8B8</p>
					</div>
					<div className='text-sm'>
						<p>+1 (438) 399-8494</p>
					</div>
				</div>
			</div>
		</footer>
	);
}

const FooterData = [
	{
		category: 'Company',
		items: [
			{
				name: 'About',
				path: '/about-us',
			},
			{
				name: 'Career',
				path: '#',
			},
			// {
			// 	name: 'Contact',
			// 	path: '/contact',
			// },
		],
	},
	{
		category: 'Legal',
		items: [
			{
				name: 'Terms of Use',
				path: '/terms-of-use',
			},
			{
				name: 'Privacy Policy',
				path: '/privacy-policy',
			},
			{
				name: 'Code of Conduct',
				path: '/code-of-conduct',
			},
			{
				name: 'End User License Agreement',
				path: '/eula',
			},
		],
	},
];
