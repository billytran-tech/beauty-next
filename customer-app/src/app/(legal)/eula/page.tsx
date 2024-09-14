import React from 'react';
import styles from '../legal.module.css';

export default async function Page() {
	return (
		<div className={styles.LegalWrapper}>
			<h1 className={styles.LegalTitle}>EULA</h1>
			<h3 className={styles.EffectiveDate}>Effective: July 15, 2023</h3>

			<div className={styles.LegalItemBody}>
				<h2 className={styles.LegalItemTitle}>1. Acceptance of Terms</h2>
				<p className={styles.LegalItemContent}>
					Welcome to Suav Beauty (&apos;&apos;we,&apos;&apos;
					&apos;&apos;us,&apos;&apos; or &apos;&apos;our&apos;&apos;). This End
					User License Agreement (the &apos;&apos;Agreement&apos;&apos;)
					outlines the terms and conditions under which you may use our
					All-in-One Beauty Booking Marketplace Web Application (the
					&apos;&apos;Application&apos;&apos;). By accessing, downloading, or
					using the Application, you agree to comply with and be bound by the
					terms of this Agreement. If you do not agree to these terms, you may
					not use the Application.
				</p>
			</div>

			<div className={styles.LegalItemBody}>
				<h2 className={styles.LegalItemTitle}>2. License Grant</h2>
				<p className={styles.LegalItemContent}>
					Subject to your compliance with the terms of this Agreement, Suav
					Beauty grants you a limited, non-exclusive, non-transferable, and
					revocable license to use the Application for your personal,
					non-commercial use. This license does not grant you any ownership
					rights or intellectual property rights in the Application.
				</p>
			</div>

			<div className={styles.LegalItemBody}>
				<h2 className={styles.LegalItemTitle}>3. Restrictions</h2>
				<p className={styles.LegalItemContent}>
					You agree not to:
					<ul>
						<li>
							Copy, modify, or distribute the Application, in whole or in part.
						</li>
						<li>
							Reverse engineer, decompile, disassemble, or attempt to derive the
							source code of the Application.
						</li>
						<li>
							Use the Application in any manner that violates applicable laws or
							regulations.
						</li>
						<li>
							Use the Application to engage in any unauthorized or illegal
							activities.
						</li>
						<li>
							Remove or alter any copyright, trademark, or other proprietary
							notices from the Application.
						</li>
					</ul>
				</p>
			</div>

			<div className={styles.LegalItemBody}>
				<h2 className={styles.LegalItemTitle}>4. User Content</h2>
				<p className={styles.LegalItemContent}>
					By using the Application, you may submit or upload content, including
					text, images, and other materials (&apos;&apos;User
					Content&apos;&apos;). You retain ownership of your User Content.
					However, by submitting User Content, you grant Suav Beauty a
					worldwide, royalty-free, sublicensable, and transferable license to
					use, reproduce, distribute, prepare derivative works of, and display
					your User Content in connection with the Application.
				</p>
			</div>

			<div className={styles.LegalItemBody}>
				<h2 className={styles.LegalItemTitle}>5. Privacy</h2>
				<p className={styles.LegalItemContent}>
					Your use of the Application is also governed by our Privacy Policy ,
					which describes how we collect, use, and protect your personal
					information.
				</p>
			</div>

			<div className={styles.LegalItemBody}>
				<h2 className={styles.LegalItemTitle}>6. Termination</h2>
				<p className={styles.LegalItemContent}>
					This Agreement is effective until terminated. Suav Beauty may
					terminate this Agreement at any time without notice if you fail to
					comply with its terms. Upon termination, you must cease all use of the
					Application and destroy all copies in your possession.
				</p>
			</div>

			<div className={styles.LegalItemBody}>
				<h2 className={styles.LegalItemTitle}>7. Disclaimer of Warranties</h2>
				<p className={styles.LegalItemContent}>
					The Application is provided &apos;&apos;as is&apos;&apos; without
					warranties of any kind, whether express or implied. Suav Beauty
					disclaims all warranties, including but not limited to, the implied
					warranties of merchantability, fitness for a particular purpose, and
					non-infringement.
				</p>
			</div>

			<div className={styles.LegalItemBody}>
				<h2 className={styles.LegalItemTitle}>8. Limitation of Liability</h2>
				<p className={styles.LegalItemContent}>
					To the extent permitted by law, Suav Beauty shall not be liable for
					any indirect, incidental, special, consequential, or punitive damages
					arising out of or in connection with the use of the Application, even
					if advised of the possibility of such damages.
				</p>
			</div>

			<div className={styles.LegalItemBody}>
				<h2 className={styles.LegalItemTitle}>9. Governing Law</h2>
				<p className={styles.LegalItemContent}>
					This Agreement shall be governed by and construed in accordance with
					the laws of Canada. Any disputes arising under or in connection with
					this Agreement shall be subject to the exclusive jurisdiction of the
					courts located in Canada.
				</p>
			</div>

			<div className={styles.LegalItemBody}>
				<h2 className={styles.LegalItemTitle}>10. Changes to the Agreement</h2>
				<p className={styles.LegalItemContent}>
					Suav Beauty reserves the right to modify or update this Agreement at
					any time. We will notify you of any material changes by posting the
					updated Agreement within the Application. Your continued use of the
					Application after such changes constitutes your acceptance of the
					revised Agreement.
				</p>
			</div>

			<div className={styles.LegalItemBody}>
				<h2 className={styles.LegalItemTitle}>11. Contact Us</h2>
				<p className={styles.LegalItemContent}>
					If you have any questions or concerns about this Agreement, please
					contact us at{' '}
					<a href='mailto:hello@suavbeauty.com'>hello@suavbeauty.com</a>.
				</p>
			</div>

			<div className={styles.LegalItemBody}>
				<h2 className={styles.LegalItemTitle}>By using the Service</h2>
				<p className={styles.LegalItemContent}>
					you acknowledge that you have read and understood this EULA and
					consent to the collection, use, and sharing of your personal
					information as described herein.
				</p>
			</div>

			<div className={styles.LegalItemBody}>
				<h2 className={styles.LegalItemTitle}>Suav Beauty</h2>
			</div>
		</div>
	);
}
