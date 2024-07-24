import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '../globals.css';
import ProfileHeader from '@/components/profile-header';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
	title: 'Profile | Suav Beauty Business',
	description:
		'Suav Beauty Business is a platform for beauty professionals to manage their business.',
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<div className='flex flex-col'>
			<ProfileHeader />
			<section className='flex-1'>{children}</section>
		</div>
	);
}
