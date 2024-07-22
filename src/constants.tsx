import { Icon } from '@iconify/react';

import { SideNavItem } from './types';

export const SIDENAV_ITEMS: SideNavItem[] = [
	{
		title: 'Home',
		path: '/',
		icon: <Icon icon='lucide:home' width='24' height='24' />,
	},
	{
		title: 'Bookings',
		path: '/bookings',
		icon: <Icon icon='lucide:calendar' width='24' height='24' />,
	},
	{
		title: 'My Profile',
		path: '/profile',
		icon: <Icon icon='lucide:users' width='24' height='24' />,
	},
	{
		title: 'Help',
		path: '/help',
		icon: <Icon icon='lucide:help-circle' width='24' height='24' />,
	},
	// {
	// 	title: 'Chat',
	// 	path: '/chat',
	// 	icon: <Icon icon='lucide:chat' width='24' height='24' />,
	// 	submenu: true,
	// 	subMenuItems: [
	// 		{ title: 'All', path: '/clients' },
	// 		{ title: 'Web Design', path: '/clients/chat' },
	// 	],
	// },
];
