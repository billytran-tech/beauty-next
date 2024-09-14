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
	{
		title: 'Explore',
		path: '/explore',
		icon: <Icon icon='lucide:search' width='20' height='20' />,
	},
];
