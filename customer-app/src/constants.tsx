import { Icon } from '@iconify/react';

import { NavItem } from './types';

export const NAV_ITEMS: NavItem[] = [
	{
		title: 'Home',
		path: '/',
		icon: <Icon icon='lucide:home' width='20' height='20' />,
	},
	{
		title: 'Bookings',
		path: '/bookings',
		icon: <Icon icon='lucide:calendar' width='20' height='20' />,
	},
	// {
	// 	title: 'Chat',
	// 	path: '/help',
	// 	icon: (
	// 		<Icon icon='fluent:chat-multiple-28-regular' width='25' height='25' />
	// 	),
	// },
];
