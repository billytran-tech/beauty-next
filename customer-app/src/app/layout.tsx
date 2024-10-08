import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import HeaderMobile from '@/components/header-mobile';
import Header from '@/components/header';
import PageWrapper from '@/components/page-wrapper';
import dynamic from 'next/dynamic';
import { Providers } from './provider';
import { Toaster } from 'sonner';
import { Footer } from '@/components/footer';

const PostHogPageView = dynamic(() => import('./PostHogPageView'), {
	ssr: false,
});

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
				<Providers>
					<PostHogPageView />
					<main>
						<Header />
						<HeaderMobile />
						<PageWrapper>{children}</PageWrapper>
						<Toaster richColors />
					</main>
					<Footer />
				</Providers>
			</body>
		</html>
	);
}
