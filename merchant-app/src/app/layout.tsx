import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/header';
import HeaderMobile from '@/components/header-mobile';
import SideNav from '@/components/side-nav';
import PageWrapper from '@/components/page-wrapper';
import MarginWidthWrapper from '@/components/margin-width-wrapper';
import { Providers } from '@/app/provider';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';
import { Toaster } from 'sonner';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
	title: 'Suav Beauty Business',
	description:
		'Suav Beauty Business is a platform for beauty professionals to manage their business.',
};

export default async function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	const session = await getServerSession(authOptions);
	if (session) {
		return (
			<html lang='en'>
				<body className={`bg-white ${inter.className}`}>
					<Providers>
						<div className='flex'>
							<SideNav />
							<main className='flex-1'>
								<MarginWidthWrapper>
									<Header />
									<HeaderMobile />
									<PageWrapper>{children}</PageWrapper>
									<Toaster richColors expand />
								</MarginWidthWrapper>
							</main>
						</div>
					</Providers>
				</body>
			</html>
		);
	}
	return (
		<html lang='en'>
			<body className={`bg-white ${inter.className}`}>
				<Providers>
					<div className='flex'>
						<main className='flex-1'>{children}</main>
						<Toaster richColors />
					</div>
				</Providers>
			</body>
		</html>
	);
}
