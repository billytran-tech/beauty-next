import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '../globals.css';
import ProfileHeader from '@/components/profile-header';
import { getMerchantProfile } from '@/app/actions';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
	title: 'Profile | Suav Beauty Business',
	description:
		'Suav Beauty Business is a platform for beauty professionals to manage their business.',
};

export default async function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	const merchant_profile_res = await getMerchantProfile();
	// console.log(merchant_profile_res.message, 'merchant_profile_res');

	return (
		<div className='flex flex-col'>
			<ProfileHeader
				name={merchant_profile_res.message.name}
				profession={merchant_profile_res.message.profession}
				profile_picture_url={merchant_profile_res.message.profile_picture_url}
			/>
			<section className='flex-1'>{children}</section>
		</div>
	);
}
