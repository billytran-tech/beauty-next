import React from 'react';
import styles from '../legal.module.css';

export default async function Page() {
	return (
		<div className={styles.LegalWrapper}>
			<h1 className={styles.LegalTitle}>Code of Conduct</h1>
			<h3 className={styles.EffectiveDate}>Effective: July 15, 2023</h3>

			<div className={styles.LegalItemBody}>
				<h2 className={styles.LegalItemTitle}>1. Respect and Courtesy</h2>
				<p className={styles.LegalItemContent}>
					a. Treat other users, service providers, and Suav Beauty Technology
					Solutions Inc. staff with respect, kindness, and professionalism.
					<br />
					b. Refrain from using offensive, discriminatory, or hateful language,
					images, or content that may create a hostile environment.
				</p>
			</div>

			<div className={styles.LegalItemBody}>
				<h2 className={styles.LegalItemTitle}>2. Appropriate Content</h2>
				<p className={styles.LegalItemContent}>
					a. Do not post or share any content that is illegal, obscene, sexually
					explicit, or otherwise inappropriate.
					<br />
					b. Avoid sharing false or misleading information that may harm or
					mislead other users.
				</p>
			</div>

			<div className={styles.LegalItemBody}>
				<h2 className={styles.LegalItemTitle}>3. User Content</h2>
				<p className={styles.LegalItemContent}>
					a. Ensure that any User Content you submit or upload is accurate,
					relevant, and respectful of others&apos; opinions and viewpoints.
					<br />
					b. Do not infringe upon the intellectual property rights or privacy of
					others when sharing content.
				</p>
			</div>

			<div className={styles.LegalItemBody}>
				<h2 className={styles.LegalItemTitle}>
					4. Privacy and Confidentiality
				</h2>
				<p className={styles.LegalItemContent}>
					a. Respect the privacy of other users and service providers. Do not
					share personal information without explicit consent.
					<br />
					b. Do not share confidential or sensitive information within the
					Application.
				</p>
			</div>

			<div className={styles.LegalItemBody}>
				<h2 className={styles.LegalItemTitle}>5. Booking and Communication</h2>
				<p className={styles.LegalItemContent}>
					a. Make bookings in good faith and honor your commitments to service
					providers. If you need to cancel or reschedule an appointment, do so
					in a timely manner.
					<br />
					b. Communicate with service providers and other users professionally
					and considerately.
				</p>
			</div>

			<div className={styles.LegalItemBody}>
				<h2 className={styles.LegalItemTitle}>6. Compliance with Laws</h2>
				<p className={styles.LegalItemContent}>
					a. Abide by all applicable laws, regulations, and policies while using
					the Application.
					<br />
					b. Do not engage in any activity that could facilitate illegal or
					unethical behavior.
				</p>
			</div>

			<div className={styles.LegalItemBody}>
				<h2 className={styles.LegalItemTitle}>7. Reporting Violations</h2>
				<p className={styles.LegalItemContent}>
					a. If you encounter behavior that violates this Code of Conduct or if
					you have concerns about another user&apos;s behavior, please report it
					to Suav Beauty using the appropriate reporting mechanisms provided
					within the Application.
				</p>
			</div>

			<div className={styles.LegalItemBody}>
				<h2 className={styles.LegalItemTitle}>8. Consequences of Violations</h2>
				<p className={styles.LegalItemContent}>
					a. Violations of this User Code of Conduct may result in sanctions,
					including but not limited to warnings, temporary suspension, or
					permanent termination of your account.
					<br />
					b. Suav Beauty reserves the right to take appropriate actions based on
					the severity and frequency of the violation.
				</p>
			</div>

			<div className={styles.LegalItemBody}>
				<h2 className={styles.LegalItemTitle}>9. Contact Us</h2>
				<p className={styles.LegalItemContent}>
					If you have any questions or concerns about this User Code of Conduct,
					please contact us at{' '}
					<a href='mailto:hello@suavbeauty.com'>hello@suavbeauty.com</a>.
				</p>
			</div>

			<div className={styles.LegalItemBody}>
				<h2 className={styles.LegalItemTitle}>By using the Service</h2>
				<p className={styles.LegalItemContent}>
					you acknowledge that you have read and understood this Code of Conduct
					and consent to the collection, use, and sharing of your personal
					information as described herein.
				</p>
			</div>

			<div className={styles.LegalItemBody}>
				<h2 className={styles.LegalItemTitle}>Suav Beauty</h2>
			</div>
		</div>
	);
}
