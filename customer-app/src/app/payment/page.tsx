'use client';
import React, { useCallback, useEffect, useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import {
	EmbeddedCheckoutProvider,
	EmbeddedCheckout,
} from '@stripe/react-stripe-js';
import { useSearchParams } from 'next/navigation';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY!);

export default function PaymentPage() {
	const searchParams = useSearchParams();
	// const [referrer, setReferrer] = useState('');

	// useEffect(() => {
	//     setReferrer(document.referrer);
	//   }, []);

	const options = { clientSecret: searchParams.get('cs') };
	// return (
	// 	<>
	// 		<span className='font-semibold'>Client Secret: {client_secret}</span>
	// 	</>
	// );
	//   const fetchClientSecret = useCallback(() => {
	//     // Create a Checkout Session
	//     return fetch("/api/checkout_sessions", {
	//       method: "POST",
	//     })
	//       .then((res) => res.json())
	//       .then((data) => data.clientSecret);
	//   }, []);

	//   const options = {client_secret};

	return (
		<div id='checkout'>
			<EmbeddedCheckoutProvider stripe={stripePromise} options={options}>
				<EmbeddedCheckout />
			</EmbeddedCheckoutProvider>
		</div>
	);
}
