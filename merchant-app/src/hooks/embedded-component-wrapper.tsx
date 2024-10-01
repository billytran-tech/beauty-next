'use client';

import { ConnectComponentsProvider } from '@stripe/react-connect-js';
import { EmbeddedComponentProvider } from '@/hooks/embedded-component-provider';
import { useConnect } from '@/hooks/use-connect';

export const EmbeddedComponentWrapper = ({
	demoOnboarding,
	children,
}: {
	demoOnboarding?: boolean;
	children: React.ReactNode;
}) => {
	const { hasError, stripeConnectInstance } = useConnect(!!demoOnboarding);
	if (hasError || !stripeConnectInstance) {
		return null;
	}

	return (
		<ConnectComponentsProvider connectInstance={stripeConnectInstance}>
			<EmbeddedComponentProvider connectInstance={stripeConnectInstance}>
				{children}
			</EmbeddedComponentProvider>
		</ConnectComponentsProvider>
	);
};
