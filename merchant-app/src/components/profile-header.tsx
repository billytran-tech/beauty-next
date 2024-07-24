// 'use client';
import React from 'react';
import TabNav from './tab-nav';

const ProfileHeader = () => {
	return (
		<div className='flex flex-col items-center justify-center h-48 w-full border border-dashed border-black'>
			<div className='flex items-center justify-center h-32'>
				Profile Header Content
			</div>
			<TabNav />
		</div>
	);
};

export default ProfileHeader;
