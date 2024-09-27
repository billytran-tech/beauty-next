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
import BottomTabNavComponent from '@/components/bottom-tab-nav';
import OnboardingPage from './onboarding/page';
import {
	getMerchantProfile,
	getPhoneVerificationStatus,
	getUserProfile,
} from '@/app/actions';
import dynamic from 'next/dynamic';
import OnboardingHeader from '@/components/onboarding-header';
import OnboardingHeaderMobile from '@/components/onboarding-header-mobile';

const PostHogPageView = dynamic(() => import('./PostHogPageView'), {
	ssr: false,
});

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
	title: 'Suav Beauty Business',
	description:
		'Suav Beauty Business is a platform for beauty professionals to manage their business.',
};

interface Currency {
	code: string;
	symbol: string;
	name: string;
}

interface Country {
	name: string;
	code: string;
	dialing_code: String;
	currency: Currency;
}

interface Email {
	email: string;
	is_verified: boolean;
}

interface PhoneNumber {
	number: string;
	is_verified: string;
	dialing_code: string;
}

interface Contact {
	email?: Email;
	phone_number: PhoneNumber;
}

interface UserProfile {
	first_name: string;
	last_name: string;
	country: Country;
	contact_info: Contact;
}

interface PhoneVerificationStatusResponse {
	is_verified: boolean;
}

export default async function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	const session = await getServerSession(authOptions);

	const user_profile_res = await getUserProfile();
	const user_profile_status = user_profile_res.status;
	// const user_profile = await user_profile_res.json();

	const merchant_profile_res = await getMerchantProfile();
	const merchant_profile_status = merchant_profile_res.status;

	const phone_verification_res = await getPhoneVerificationStatus();
	const phone_verification_status = () => {
		if (phone_verification_res.status === 200)
			return (phone_verification_res.message as PhoneVerificationStatusResponse)
				.is_verified;
		return false;
	};

	// const phone_verification_status = 200;
	// const verification_status = {
	// 	is_verified: false,
	// // // };
	// console.log(user_profile_status, 'USER_PROFILE_STATUS');
	// console.log(merchant_profile_status, 'MERCHANT_PROFILE_STATUS');
	// console.log(phone_verification_status(), 'PHONE NUMBER VERIFIED STATUS');
	const onboarding_complete =
		merchant_profile_res.status === 200 &&
		user_profile_status === 200 &&
		phone_verification_status();
	// const onboarding_complete = false;
	// if (user_profile_status === 500) {

	// }
	// console.log(user_profile_status, 'status');
	// console.log(await user_profile_res.json());

	// const merchant_profile_res = await fetch(
	// 	'https://fastapi-suav-app-hrenfte6gwd8gsde.southafricanorth-01.azurewebsites.net/api/merchant/get-my-profile'
	// );
	// let mockres = 200;
	// const merchant_profile_status = merchant_profile_res.status;

	if (session) {
		if (!onboarding_complete) {
			return (
				<html lang='en'>
					<body className={`bg-white ${inter.className}`}>
						<Providers>
							<OnboardingHeader />
							<OnboardingHeaderMobile />
							<OnboardingPage />
							<Toaster richColors />
						</Providers>
					</body>
				</html>
			);
		} else {
			return (
				<html lang='en'>
					<body className={`bg-white ${inter.className}`}>
						<Providers>
							<PostHogPageView />

							<div className='flex z-2'>
								<SideNav />
								<main className='flex-1 pb-12 md:pb-0'>
									<MarginWidthWrapper>
										<Header />
										<HeaderMobile />
										<PageWrapper>{children}</PageWrapper>
										<Toaster richColors expand />
									</MarginWidthWrapper>
								</main>
								<BottomTabNavComponent />
							</div>
						</Providers>
					</body>
				</html>
			);
		}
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
