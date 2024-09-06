import React from 'react';
import WelcomeAuthComponent from '@/components/auth/auth-welcome';

export default async function ProfileOverviewPage() {
	return (
		<div className='flex items-center md:h-[calc(100vh-10rem)] h-screen justify-center'>
			<WelcomeAuthComponent />
		</div>
	);
}
