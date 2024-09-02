import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import HeaderMobile from '@/components/header-mobile';
import Header from '@/components/header';
import PageWrapper from '@/components/page-wrapper';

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
		<html lang='en'>
			<body className={inter.className}>
				<main>
					<Header />
					<HeaderMobile />
					<PageWrapper>{children}</PageWrapper>
				</main>
			</body>
		</html>
	);
}
