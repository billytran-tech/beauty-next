import { Icon } from '@iconify/react';

import { SideNavItem, TabNavItems } from './types';
import { Calendar, HomeIcon, UserIcon } from 'lucide-react';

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
		title: 'Profile',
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

export const TABNAV_ITEMS: TabNavItems[] = [
	{
		title: 'Overview',
		path: '/profile',
		value: 'overview',
	},
	{
		title: 'Services',
		path: '/profile/services',
		value: 'services',
	},
	{
		title: 'Reviews',
		path: '/profile/reviews',
		value: 'reviews',
	},
	{
		title: 'Media',
		path: '/profile/media',
		value: 'media',
	},
	{
		title: 'Notification',
		path: '/profile/notifications',
		value: 'notifications',
	},
];

export const OVERVIEW_NAV = [
	{
		id: 'basicinfo-form',
		title: 'Basic Information',
		href: '#basicinfo',
	},
	{
		id: 'location-form',
		title: 'Location Information',
		href: '#location',
	},
	// {
	// 	id: 'contact-form',
	// 	title: 'Contact Information',
	// 	href: '#contact',
	// },
];

export const BOTTOM_NAV_ITEMS: SideNavItem[] = [
	{
		title: 'Home',
		path: '/',
		icon: <HomeIcon className='h-5 w-5' />,
	},
	{
		title: 'Bookings',
		path: '/bookings',
		icon: <Calendar className='h-5 w-5' />,
	},
	{
		title: 'Profile',
		path: '/profile',
		icon: <UserIcon className='h-5 w-5' />,
	},
	// {
	// 	title: 'Help',
	// 	path: '/help',
	// 	icon: <Icon icon='lucide:help-circle' width='24' height='24' />,
	// },
	//
];
