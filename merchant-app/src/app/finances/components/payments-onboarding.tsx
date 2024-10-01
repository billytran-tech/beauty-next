'use client';

import { ConnectAccountOnboarding } from '@stripe/react-connect-js';
import EmbeddedComponentContainer from '@/components/stripe/embedded-component-container';
import React from 'react';
import { signIn, useSession } from 'next-auth/react';
import { EmbeddedComponentWrapper } from '@/hooks/embedded-component-wrapper';

export default function PaymentsOnboarding() {
	const { data: session } = useSession();
	const stripeAccount = session?.user.stripeAccount;

	const isCustom =
		stripeAccount?.controller?.stripe_dashboard?.type === 'none' &&
		stripeAccount?.controller?.losses?.payments === 'application' &&
		stripeAccount?.controller?.requirement_collection === 'application';

	return (
		<EmbeddedComponentWrapper>
			<EmbeddedComponentContainer componentName='AccountOnboarding'>
				<ConnectAccountOnboarding
					onExit={() => {
						signIn('auth0');
						// window.location.href = '/home?shownux=true';
					}}
				/>
			</EmbeddedComponentContainer>
		</EmbeddedComponentWrapper>
	);
}
