import React from 'react';
import SignUpForm from './components/signup-form';
import RegisterMerchantForm from './components/register-form';
import VerifyPhone from './components/verify-phone';
import {
	getAvailableCountries,
	getMerchantProfile,
	getPhoneVerificationStatus,
	getUserProfile,
} from '@/app/actions';

interface PhoneVerificationStatusResponse {
	is_verified: boolean;
}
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
	// contact_info: Contact;
}
export default async function OnboardingPage() {
	const user_profile_res = await getUserProfile();
	const user_profile_status = user_profile_res.status;

	const user = user_profile_res.message as UserProfile;
	const country_phone =
		user?.country?.dialing_code + ' (' + user?.country?.code + ')';

	// console.log(JSON.stringify(user.country), 'HELLO');

	const countries = await getAvailableCountries();
	// console.log(countries_list, 'LIST');
	// const countries = await countries_list.json();

	const merchant_profile_res = await getMerchantProfile();
	const merchant_profile_status = merchant_profile_res.status;

	const phone_verification_res = await getPhoneVerificationStatus();
	const phone_verification_status = () => {
		if (phone_verification_res.status === 200)
			return (phone_verification_res.message as PhoneVerificationStatusResponse)
				.is_verified;
		return false;
	};

	const user_profile_exists = user_profile_status === 200;
	const merchant_profile_exists = merchant_profile_status === 200;
	const phone_is_verified = phone_verification_status();

	return (
		<div className='flex items-center md:h-[calc(100vh-10rem)] h-screen justify-center'>
			{!user_profile_exists ? (
				<SignUpForm countries={countries} />
			) : user_profile_exists && !phone_is_verified ? (
				<VerifyPhone country_code={country_phone} />
			) : !merchant_profile_exists ? (
				<RegisterMerchantForm country={user.country} />
			) : (
				<div>
					<p className='font-semibold text-3xl'>
						Oops, you definitely should NOT be seeing this screen.
					</p>
				</div>
			)}
		</div>
	);
}
