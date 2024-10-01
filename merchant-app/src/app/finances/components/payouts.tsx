'use client';

import { ConnectPayouts } from '@stripe/react-connect-js';
import Container from '@/components/stripe/container';
import EmbeddedComponentContainer from '@/components/stripe/embedded-component-container';
// import {Button} from '@/components/button';
import { LoaderCircle, Plus } from 'lucide-react';
import { useSession } from 'next-auth/react';
import React from 'react';
import { EmbeddedComponentWrapper } from '@/hooks/embedded-component-wrapper';
// import CreatePayoutsButton from '@/app/components/testdata/CreatePayoutsButton';

export default function Payouts() {
	return (
		<EmbeddedComponentWrapper>
			<>
				<Container>
					<h1 className='ml-1 text-xl font-bold'>Recent payouts</h1>
					<EmbeddedComponentContainer componentName='Payouts'>
						<ConnectPayouts />
					</EmbeddedComponentContainer>
				</Container>
			</>
		</EmbeddedComponentWrapper>
	);
}
