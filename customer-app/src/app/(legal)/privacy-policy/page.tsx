import React from 'react';
import styles from '../legal.module.css';

export default async function Page() {
	return (
		<div className={styles.LegalWrapper}>
			<h1 className={styles.LegalTitle}>Privacy Policy</h1>
			<h3 className={styles.EffectiveDate}>Effective: July 15, 2023</h3>

			<div className={styles.LegalItemBody}>
				<h2 className={styles.LegalItemTitle}>1. Information We Collect</h2>
				<p className={styles.LegalItemContent}>
					We may collect and process the following types of personal
					information:
					<ul>
						<li>
							Contact Information: Your name, email address, phone number, and
							postal address.
						</li>
						<li>
							Profile Information: Your profile picture, beauty preferences, and
							any other information you provide when creating a user profile.
						</li>
						<li>
							Booking Information: Details about the beauty services you book
							through the Service, including appointment times, service
							providers, and payment information.
						</li>
						<li>
							Communication Data: Information from your communications with us,
							including emails, messages, and customer support interactions.
						</li>
						<li>
							Usage Data: Information about how you use the Service, including
							browsing activity, pages viewed, and interactions with features.
						</li>
					</ul>
				</p>
			</div>

			<div className={styles.LegalItemBody}>
				<h2 className={styles.LegalItemTitle}>
					2. How We Use Your Information
				</h2>
				<p className={styles.LegalItemContent}>
					We use the collected information for the following purposes:
					<ul>
						<li>
							Providing and Improving the Service: Managing appointments,
							connecting you with beauty service providers, and enhancing your
							experience on the platform.
						</li>
						<li>
							Communication: Sending you service-related updates, confirmations,
							reminders, and responding to your inquiries.
						</li>
						<li>
							Personalization: Tailoring the Service to your preferences,
							recommending beauty services, and improving content based on your
							usage patterns.
						</li>
						<li>
							Marketing: Sending you promotional offers, newsletters, and other
							marketing communications (you can opt out at any time).
						</li>
						<li>
							Legal Obligations: Complying with legal obligations and resolving
							disputes.
						</li>
					</ul>
				</p>
			</div>

			<div className={styles.LegalItemBody}>
				<h2 className={styles.LegalItemTitle}>3. Sharing Your Information</h2>
				<p className={styles.LegalItemContent}>
					We may share your personal information with:
					<ul>
						<li>
							Beauty Service Providers: Sharing your booking details with the
							service providers you choose to book appointments with.
						</li>
						<li>
							Third-party Service Providers: Engaging third parties to help us
							operate the Service, such as payment processors and email
							communication platforms.
						</li>
						<li>
							Legal and Regulatory Authorities: Complying with legal obligations
							and responding to lawful requests from government agencies.
						</li>
					</ul>
				</p>
			</div>

			<div className={styles.LegalItemBody}>
				<h2 className={styles.LegalItemTitle}>4. Your Choices</h2>
				<p className={styles.LegalItemContent}>
					<ul>
						<li>
							Account Information: You can review and update your account
							information at any time through the Service.
						</li>
						<li>
							Communication Preferences: You can opt out of receiving marketing
							communications by following the unsubscribe instructions in the
							emails you receive.
						</li>
						<li>
							Cookies and Tracking: You can adjust your browser settings to
							manage cookies and tracking technologies.
						</li>
					</ul>
				</p>
			</div>

			<div className={styles.LegalItemBody}>
				<h2 className={styles.LegalItemTitle}>5. Data Security</h2>
				<p className={styles.LegalItemContent}>
					We implement security measures to protect your personal information
					from unauthorized access and disclosure.
				</p>
			</div>

			<div className={styles.LegalItemBody}>
				<h2>6. Children&apos;s Privacy</h2>
				<p className={styles.LegalItemContent}>
					The Service is not intended for children under the age of 16. We do
					not knowingly collect personal information from children.
				</p>
			</div>

			<div className={styles.LegalItemBody}>
				<h2 className={styles.LegalItemTitle}>
					7. Changes to this Privacy Policy
				</h2>
				<p className={styles.LegalItemContent}>
					We may update this Privacy Policy to reflect changes in our practices.
					We will notify you of any significant changes.
				</p>
			</div>

			<div className={styles.LegalItemBody}>
				<h2 className={styles.LegalItemTitle}>8. Contact Us</h2>
				<p className={styles.LegalItemContent}>
					If you have any questions or concerns about this Privacy Policy,
					please contact us at{' '}
					<a href='mailto:hello@suavbeauty.com'>hello@suavbeauty.com</a>.
				</p>
			</div>

			<div className={styles.LegalItemBody}>
				<h2 className={styles.LegalItemTitle}>By using the Service</h2>
				<p className={styles.LegalItemContent}>
					you acknowledge that you have read and understood this Privacy Policy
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
