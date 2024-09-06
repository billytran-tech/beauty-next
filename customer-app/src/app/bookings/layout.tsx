import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { BookingNav } from './components/booking-nav';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
	title: 'Suav Beauty - Tap Into Your Beauty',
	description: 'Find stylists near you and book your next appointment.',
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		// <div className='flex md:h-[calc(100vh-100px)]'>
		// {/* <BookingNav /> */}
		// <div className='flex lg:flex-row md:w-1/2 lg:w-[70%] border border-dashed border-black '>
		<div className=''>{children}</div>
		// </div>
	);
}
