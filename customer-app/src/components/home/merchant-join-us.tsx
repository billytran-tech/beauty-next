import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

import styles from './homepage.module.css';
import { Button } from '../button';
import { HomePageCallToAction } from './call-to-action';

export function MerchantJoinUs() {
	return (
		<section className={styles.JoinUsSection}>
			<div className={styles.JoinUsTopDiv}>
				{/* Left Side */}
				<p className={styles.JoinUsThinking}>
					Thinking about becoming a stylist?
				</p>

				{/* Right Side */}

				<div className={styles.JoinUsCounter}>
					<p className={styles.JoinUsCounterNumber}>100+</p>
					<p className={styles.JoinUsCounterText}>
						and counting is the number of stylists working with Suav Beauty.
					</p>
				</div>
			</div>

			<div className={styles.JoinUsBottomDiv}>
				{/* left side */}
				<div className={styles.JoinUsBottomDivImageContainer}>
					<Image
						src='/images/joinusimage.png' // Replace with your image path
						alt='Image of customer'
						style={{ objectFit: 'cover' }}
						fill
					/>
				</div>
				{/* right side */}
				<div className={styles.JoinUsBottomDivRight}>
					<p className={styles.JoinUsBottomDivText}>
						Join Suav and take advantage all of the perks that comes with it
					</p>

					<Button className='bg-[#371a4d] w-56 h-14'>Join Suav Stylists</Button>

					{/* </Link> */}
				</div>
			</div>

			{/* Join Us Card */}
			<div></div>
		</section>
	);
}

// .JoinUsBottomDivButton {
// 	display: flex;
// 	width: 14.9375rem;
// 	height: 3.4375rem;
// 	padding: 0.75rem 1.125rem;
// 	justify-content: center;
// 	align-items: center;
// 	gap: 0.625rem;
// 	flex-shrink: 0;
// 	border-radius: 0.375rem;
// 	background: #371a4d;
// }
