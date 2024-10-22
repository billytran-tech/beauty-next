import React from 'react';
import Image from 'next/image';
import styles from './homepage.module.css';
export function MerchantCOOSection() {
	return (
		<section>
			<div className={styles.StylistSection}>
				{/* p tag */}
				<p className={styles.StylistSectionFirstTitle}>
					Think of us as your virtual COO
				</p>
				{/* p tag */}
				<p className={styles.StylistSectionSecondTitle}>
					Designed to elevate your marketing strategy{' '}
				</p>
			</div>

			<div className={styles.MerchantCOOContentDiv}>
				<div className={styles.MerchantCOORowItem}>
					{/* Image Container */}
					<div className={styles.MerchantCOOImageContainer}>
						<Image
							src='/images/merchCOO1.png'
							alt='Left Image'
							style={{ objectFit: 'cover' }}
							fill
						/>
					</div>

					{/* AccompanyingText */}
					<div className={styles.MerchantCOOTextDiv}>
						{/* Title */}
						<p className={styles.MerchantPCOOTitle}>Sell any style</p>
						{/* p text */}
						<p className={styles.MerchantPCOOText}>
							Hair styling sessions. Makeup consultations. Spa treatments.
							Skincare peels. Suav was created to help beauty professionals and
							enthusiasts explore a variety of services and appointments.
							Anytime, Anywhere.
						</p>
					</div>
				</div>
				<div className={styles.MerchantCOORowItem2}>
					{/* Image Container */}
					<div className={styles.MerchantCOOImageContainer}>
						<Image
							src='/images/merchCOO2.png'
							alt='Left Image'
							style={{ objectFit: 'cover' }}
							fill
						/>
						{/* <div className={styles.MerchantCOOBadge}>
                        <div className={styles.MerchantCOOBadgeInnerDiv}>
                            <svg
                                width='25'
                                height='24'
                                viewBox='0 0 25 24'
                                fill='none'
                                xmlns='http://www.w3.org/2000/svg'
                            >
                                <g clip-path='url(#clip0_1_11264)'>
                                    <path
                                        d='M12.4997 -0.5C11.7314 -0.5 10.9831 -0.254866 10.3637 0.199742L8.98874 1.20974C8.71474 1.41074 8.39574 1.54274 8.05974 1.59374L6.37274 1.85274C5.61341 1.96942 4.9111 2.32531 4.36796 2.86863C3.82482 3.41195 3.46917 4.11437 3.35274 4.87374L3.09374 6.55974C3.04274 6.89574 2.91074 7.21474 2.70974 7.48874L1.69974 8.86374C1.24513 9.48314 1 10.2314 1 10.9997C1 11.7681 1.24513 12.5163 1.69974 13.1357L2.70974 14.5107C2.91086 14.7849 3.04261 15.1036 3.09374 15.4397L3.35274 17.1267C3.46942 17.8861 3.82531 18.5884 4.36863 19.1315C4.91195 19.6747 5.61437 20.0303 6.37374 20.1467L8.05974 20.4057C8.39586 20.4569 8.71461 20.5886 8.98874 20.7897L10.3637 21.7997C10.9831 22.2543 11.7314 22.4995 12.4997 22.4995C13.2681 22.4995 14.0163 22.2543 14.6357 21.7997L16.0107 20.7897C16.2849 20.5886 16.6036 20.4569 16.9397 20.4057L18.6267 20.1467C19.3861 20.0301 20.0884 19.6742 20.6315 19.1309C21.1747 18.5875 21.5303 17.8851 21.6467 17.1257L21.9057 15.4397C21.9569 15.1036 22.0886 14.7849 22.2897 14.5107L23.2997 13.1357C23.7543 12.5163 23.9995 11.7681 23.9995 10.9997C23.9995 10.2314 23.7543 9.48314 23.2997 8.86374L22.2897 7.48874C22.0887 7.21474 21.9567 6.89574 21.9057 6.55974L21.6467 4.87274C21.5301 4.11341 21.1742 3.4111 20.6309 2.86796C20.0875 2.32482 19.3851 1.96917 18.6257 1.85274L16.9397 1.59374C16.6037 1.54274 16.2847 1.40974 16.0107 1.20974L14.6357 0.199742C14.0163 -0.254866 13.2681 -0.5 12.4997 -0.5Z'
                                        fill='url(#paint0_linear_1_11264)'
                                    />
                                    <path
                                        d='M17.2031 7.5L11.6016 13.1016L9 10.5'
                                        stroke='white'
                                        stroke-width='2'
                                        stroke-linecap='round'
                                        stroke-linejoin='round'
                                    />
                                </g>
                                <defs>
                                    <linearGradient
                                        id='paint0_linear_1_11264'
                                        x1='1'
                                        y1='-0.5'
                                        x2='26.0897'
                                        y2='19.9329'
                                        gradientUnits='userSpaceOnUse'
                                    >
                                        <stop stop-color='#F738FF' />
                                        <stop offset='1' stop-color='#00EFFF' />
                                    </linearGradient>
                                    <clipPath id='clip0_1_11264'>
                                        <rect
                                            width='24'
                                            height='24'
                                            fill='white'
                                            transform='translate(0.5)'
                                        />
                                    </clipPath>
                                </defs>
                            </svg>
                            <p className={styles.MerchantCOOBadgeP}>Booked</p>
                        </div>
                    </div> */}
					</div>
					{/* AccompanyingText */}
					<div className={styles.MerchantCOOTextDiv}>
						{/* Title */}
						<p className={styles.MerchantPCOOTitle}>Sell anywhere</p>
						{/* p text */}
						<p className={styles.MerchantPCOOText}>
							Take the guesswork out of marketing. Make your profile global with
							high quality pictures and impeccable service descriptions. Allow
							your clients to choose the services they want and decide between
							one-time appointments or recurring sessions with the currency of
							your choice. We handle the rest.
						</p>
					</div>
				</div>
				<div className={styles.MerchantCOORowItem}>
					{/* Image Container */}
					<div className={styles.MerchantCOOImageContainer}>
						<Image
							src='/images/merchCOO3.png'
							alt='Left Image'
							style={{ objectFit: 'cover' }}
							fill
						/>
					</div>

					{/* AccompanyingText */}
					<div className={styles.MerchantCOOTextDiv}>
						{/* Title */}
						<p className={styles.MerchantPCOOTitle}>Sell to anyone</p>
						{/* p text */}
						<p className={styles.MerchantPCOOText}>
							Say goodbye to starting from scratch and arm yourself with expert
							data to grow every part of your business from revenue to automated
							taxes and invoices. Thanks to our integrations you can easily
							connect with apps you already use to simplify every part of your
							current workflow.
						</p>
					</div>
				</div>
			</div>
		</section>
	);
}
