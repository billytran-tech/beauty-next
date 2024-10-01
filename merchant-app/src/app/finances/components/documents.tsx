'use client';
import React from 'react';

import Container from '@/components/stripe/container';
import { EmbeddedComponentWrapper } from '@/hooks/embedded-component-wrapper';
import EmbeddedComponentContainer from '@/components/stripe/embedded-component-container';
import { ConnectDocuments } from '@stripe/react-connect-js';

export default function Documents() {
	return (
		<EmbeddedComponentWrapper>
			<Container>
				<header className='mb-8 ml-2'>
					<h1 className='text-xl font-semibold'>Documents</h1>
					<h2 className='text-subdued'>
						Access documents and account statements.
					</h2>
				</header>
				<EmbeddedComponentContainer componentName='Documents'>
					<ConnectDocuments />
				</EmbeddedComponentContainer>
			</Container>
		</EmbeddedComponentWrapper>
	);
}
