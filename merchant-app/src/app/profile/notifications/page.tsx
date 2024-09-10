import { getNotificationPreferences } from '@/app/actions';
import { Switch } from '@/components/switch';
import { Icon } from '@iconify/react';
import React from 'react';

type NotificationChannel = {
	sms: boolean;
	email: boolean;
	whatsapp: boolean;
};

type NotificationPreferences = {
	BookingChanges: NotificationChannel;
	BookingReminders: NotificationChannel;
	SuavUpdates: NotificationChannel;
	SecuritySettings: NotificationChannel;
};

function isNotificationPreferences(obj: any): obj is NotificationPreferences {
	const isNotificationChannel = (
		channel: any
	): channel is NotificationChannel => {
		return (
			typeof channel.sms === 'boolean' &&
			typeof channel.email === 'boolean' &&
			typeof channel.whatsapp === 'boolean'
		);
	};

	return (
		obj &&
		isNotificationChannel(obj.BookingChanges) &&
		isNotificationChannel(obj.BookingReminders) &&
		isNotificationChannel(obj.SuavUpdates) &&
		isNotificationChannel(obj.SecuritySettings)
	);
}

function validateNotificationPreferences(data: any): NotificationPreferences {
	if (!isNotificationPreferences(data)) {
		throw new Error('Data is not a valid NotificationPreferences object');
	}
	return data;
}

export default async function NotificationSettingsPage() {
	const notification_preferences = validateNotificationPreferences(
		await getNotificationPreferences()
	);
	const renderNotificationChannel = (channel: NotificationChannel) => (
		<ul className='lg:w-1/2 xl:w-1/3'>
			<li className='border-b py-2 flex justify-between items-center'>
				<span>SMS</span> <Switch className='' checked={channel.sms} />
			</li>
			<li className='border-b py-2 flex justify-between items-center'>
				<span>Email</span> <Switch checked={channel.email} />
			</li>
			<li className='border-b py-2 flex justify-between items-center'>
				<span>WhatsApp</span>

				<Switch checked={channel.whatsapp} />
			</li>
		</ul>
	);

	return (
		<div className='flex flex-col space-y-6'>
			<div>
				<p className='font-semibold text-xl'>Booking Changes</p>
				{renderNotificationChannel(notification_preferences.BookingChanges)}
			</div>
			<div>
				<p className='font-semibold text-xl'>Booking Reminders</p>
				{renderNotificationChannel(notification_preferences.BookingReminders)}
			</div>
			<div>
				<p className='font-semibold text-xl'>Suav Updates</p>
				{renderNotificationChannel(notification_preferences.SuavUpdates)}
			</div>
			<div>
				<p className='font-semibold text-xl'>Security Settings</p>
				{renderNotificationChannel(notification_preferences.SecuritySettings)}
			</div>
		</div>
	);
}
