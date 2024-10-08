'use client';

import { Suspense } from 'react';
import PaymentPageContent from './payment-page';

export default function PaymentPage() {
	return (
		<Suspense>
			<PaymentPageContent />
		</Suspense>
	);
}
