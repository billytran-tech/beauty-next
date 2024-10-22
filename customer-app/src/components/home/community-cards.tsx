import React from 'react';
import Link from 'next/link';
import styles from './homepage.module.css';

export function CommunityCards() {
	// return (
	// 	<section className='border border-red-600 border-dashed space-y-4 lg:space-y-6 gap-5'>
	// 		<p>JOIN THE COMMUNITY BROSKI</p>
	// 	</section>
	// );
	return (
		<section className={styles.SocialSection}>
			{/* Socials */}
			<div className={styles.SocialChatCard}>
				<svg
					xmlns='http://www.w3.org/2000/svg'
					width='439'
					height='258'
					viewBox='0 0 439 258'
					fill='none'
				>
					<path
						d='M-19 252.416C83.6667 232.083 224 224.916 176 99.916C106 -4.08398 -37.5 227.416 165.5 227.416C327.9 227.416 411.5 49.0827 433 -40.084'
						stroke='#01686F'
						strokeOpacity='0.23'
						strokeWidth='11'
					/>
				</svg>
				<p className={styles.SocialChatCard}>
					Get direct access to our team: Ask us anything and chat with experts
					on our channels
				</p>

				<Link
					href={`${process.env.WHATSAPP_COMMUNITY_LINK}`}
					target='_blank'
					className={styles.SocialLinkChat}
				>
					Chat with us
				</Link>
			</div>
			{/* Get In Touch */}
			<div className={styles.SocialCommunityCard}>
				<svg
					xmlns='http://www.w3.org/2000/svg'
					width='356'
					height='258'
					viewBox='0 0 356 279'
					fill='none'
				>
					<path
						d='M-19 273.416L199.509 169.204C224.742 157.17 221.25 120.204 194.21 113.108L87.1184 85.0047C62.0016 78.4135 40.9417 104.679 52.8351 127.763L101.619 222.446C109.066 236.899 126.67 242.79 141.316 235.729L233.75 191.166L332.857 143.386C344.569 137.74 351.31 125.192 349.554 112.309L324 -75.084'
						stroke='#6B0074'
						strokeOpacity='0.23'
						strokeWidth='11'
					/>
				</svg>
				<p className={styles.SocialCommunityCard}>
					Join our events: Channel your inner artist and be part of something
					amazing
				</p>

				<Link
					href={`${process.env.FACEBOOK_COMMUNITY_LINK}`}
					target='_blank'
					className={styles.SocialLinkCommunity}
				>
					Join our community
				</Link>
			</div>
		</section>
	);
}
