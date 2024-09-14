import React from 'react';
import styles from '../legal.module.css';

export default async function Page() {
	return (
		<div className={styles.LegalWrapper}>
			<h1 className={styles.LegalTitle}>Terms of Use</h1>
			<h3 className={styles.EffectiveDate}>Effective: July 15, 2023</h3>

			<div className={styles.LegalItemBody}>
				<h2 className={styles.LegalItemTitle}>1. Acceptance of Terms</h2>
				<p className={styles.LegalItemContent}>
					Welcome to Suav Beauty (&apos;&apos;we,&apos;&apos;
					&apos;&apos;us,&apos;&apos; or &apos;&apos;our&apos;&apos;). These
					Terms of Use (the &apos;&apos;Terms&apos;&apos;) outline the terms and
					conditions under which you may access and use our All-in-One Beauty
					Booking Marketplace Web Application (the
					&apos;&apos;Application&apos;&apos;). By accessing or using the
					Application, you agree to comply with and be bound by these Terms. If
					you do not agree to these Terms, you may not use the Application.
				</p>
			</div>

			<div className={styles.LegalItemBody}>
				<h2 className={styles.LegalItemTitle}>2. Use of the Application</h2>
				<p className={styles.LegalItemContent}>
					a. You must be at least 16 years old to use the Application. By using
					the Application, you represent and warrant that you are 16 years of
					age or older.
					<br />
					b. You agree to use the Application for lawful purposes and in
					compliance with all applicable laws and regulations.
					<br />
					c. You are responsible for maintaining the confidentiality of your
					account credentials and for all activities that occur under your
					account.
				</p>
			</div>

			<div className={styles.LegalItemBody}>
				<h2 className={styles.LegalItemTitle}>3. User Conduct</h2>
				<p className={styles.LegalItemContent}>
					a. You agree not to:
					<ul>
						<li>
							Use the Application for any unauthorized or illegal purpose.
						</li>
						<li>
							Impersonate any person or entity or falsely represent your
							affiliation with any person or entity.
						</li>
						<li>
							Interfere with or disrupt the operation of the Application or
							servers.
						</li>
						<li>
							Engage in any conduct that could damage, disable, overburden, or
							impair the Application.
						</li>
					</ul>
					b. You acknowledge that you are solely responsible for any User
					Content you submit or upload through the Application.
					<br />
					c. You adhere to all aspects of our Code of Conduct which describes
					violations and consequences of misusing the platform.
				</p>
			</div>

			<div className={styles.LegalItemBody}>
				<h2 className={styles.LegalItemTitle}>4. Intellectual Property</h2>
				<p className={styles.LegalItemContent}>
					a. The Application and its content, including but not limited to text,
					images, graphics, logos, and software, are protected by copyright and
					other intellectual property laws.
					<br />
					b. You may not modify, reproduce, distribute, create derivative works,
					or publicly display any portion of the Application without our prior
					written consent.
				</p>
			</div>

			<div className={styles.LegalItemBody}>
				<h2 className={styles.LegalItemTitle}>5. User Content</h2>
				<p className={styles.LegalItemContent}>
					a. By submitting User Content, you grant Suav Beauty a worldwide,
					non-exclusive, royalty-free, sublicensable, and transferable license
					to use, reproduce, distribute, display, and create derivative works of
					your User Content in connection with the Application.
				</p>
			</div>

			<div className={styles.LegalItemBody}>
				<h2 className={styles.LegalItemTitle}>6. Privacy</h2>
				<p className={styles.LegalItemContent}>
					Your use of the Application is also governed by our Privacy Policy ,
					which describes how we collect, use, and protect your personal
					information.
				</p>
			</div>

			<div className={styles.LegalItemBody}>
				<h2 className={styles.LegalItemTitle}>7. Termination</h2>
				<p className={styles.LegalItemContent}>
					We reserve the right to suspend or terminate your access to the
					Application at any time, with or without notice, if you violate these
					Terms.
				</p>
			</div>

			<div className={styles.LegalItemBody}>
				<h2 className={styles.LegalItemTitle}>8. Disclaimer of Warranties</h2>
				<p className={styles.LegalItemContent}>
					The Application is provided &apos;&apos;as is&apos;&apos; without
					warranties of any kind, whether express or implied. We do not warrant
					that the Application will be error-free or uninterrupted.
				</p>
			</div>

			<div className={styles.LegalItemBody}>
				<h2 className={styles.LegalItemTitle}>9. Limitation of Liability</h2>
				<p className={styles.LegalItemContent}>
					To the extent permitted by law, Suav Beauty shall not be liable for
					any indirect, incidental, special, consequential, or punitive damages
					arising out of or in connection with the use of the Application.
				</p>
			</div>

			<div className={styles.LegalItemBody}>
				<h2 className={styles.LegalItemTitle}>10. Governing Law</h2>
				<p className={styles.LegalItemContent}>
					These Terms shall be governed by and construed in accordance with the
					laws of Canada. Any disputes arising under or in connection with these
					Terms shall be subject to the exclusive jurisdiction of the courts
					located in Canada.
				</p>
			</div>

			<div className={styles.LegalItemBody}>
				<h2>11. Changes to the Terms</h2>
				<p className={styles.LegalItemContent}>
					We reserve the right to modify or update these Terms at any time. We
					will notify you of any material changes by posting the updated Terms
					within the Application. Your continued use of the Application after
					such changes constitutes your acceptance of the revised Terms.
				</p>
			</div>

			<div className={styles.LegalItemBody}>
				<h2 className={styles.LegalItemTitle}>12. Contact Us</h2>
				<p className={styles.LegalItemContent}>
					If you have any questions or concerns about these Terms, please
					contact us at{' '}
					<a
						className={styles.LegalItemContent}
						href='mailto:hello@suavbeauty.com'
					>
						hello@suavbeauty.com
					</a>
					.
				</p>
			</div>

			<div className={styles.LegalItemBody}>
				<h2 className={styles.LegalItemTitle}>By using the Service</h2>
				<p className={styles.LegalItemContent}>
					you acknowledge that you have read and understood this Terms of Use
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
