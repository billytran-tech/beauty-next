'use client';

import * as React from 'react';
import {
	ConnectAccountManagement,
	ConnectNotificationBanner,
} from '@stripe/react-connect-js';
import Container from '@/components/stripe/container';
import EmbeddedComponentContainer from '@/components/stripe/embedded-component-container';
import { useSession } from 'next-auth/react';
// import EditAccountButton from '@/components/stripe/edit-account-button';
import { Link } from '@/components/link';
import { EmbeddedComponentWrapper } from '@/hooks/embedded-component-wrapper';

export default function StripeSettings() {
	const { data: session } = useSession();

	const [showBanner, setShowBanner] = React.useState(false);

	const renderConditionallyCallback = (response: {
		total: number;
		actionRequired: number;
	}) => {
		if (response && response.total > 0) {
			setShowBanner(true);
		} else {
			setShowBanner(false);
		}
	};

	return (
		<EmbeddedComponentWrapper>
			<>
				<div className={`${showBanner ? 'flex' : 'hidden'} flex-col`}>
					<EmbeddedComponentContainer
						componentName='NotificationBanner'
						className='overflow-hidden rounded-lg px-0 py-0 pb-1'
					>
						<ConnectNotificationBanner
							onNotificationsChange={renderConditionallyCallback}
						/>
					</EmbeddedComponentContainer>
				</div>

				<Container>
					<div className='flex flex-row items-center justify-between'>
						<div className='flex flex-col items-start justify-between sm:flex-row'>
							<header className='mb-5 ml-2'>
								<h1 className='text-xl font-semibold'>Account settings</h1>
								<h2 className='text-subdued'>
									Manage account and business settings.
								</h2>
							</header>
						</div>
					</div>
					<div className='flex flex-col space-y-4'>
						<EmbeddedComponentContainer componentName='AccountManagement'>
							<ConnectAccountManagement />
						</EmbeddedComponentContainer>
					</div>
				</Container>
			</>
		</EmbeddedComponentWrapper>
	);
}
