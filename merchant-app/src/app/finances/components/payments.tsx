'use client';

import * as React from 'react';
import { ConnectPayments } from '@stripe/react-connect-js';
import Container from '@/components/stripe/container';
import { EmbeddedComponentWrapper } from '@/hooks/embedded-component-wrapper';
import EmbeddedComponentContainer from '@/components/stripe/embedded-component-container';

export default function Payments() {
	return (
		<EmbeddedComponentWrapper>
			<>
				<Container>
					<h1 className='text-xl font-bold'>Recent payments</h1>
					<EmbeddedComponentContainer componentName='Payments'>
						<ConnectPayments />
					</EmbeddedComponentContainer>
				</Container>
			</>
		</EmbeddedComponentWrapper>
	);
}
