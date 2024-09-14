import React from 'react';
import styles from './merchant.module.css';

export function SuavBanner() {
	return (
		<section className={styles.BannerSection}>
			<div className={styles.Banner2}>
				<div className={styles.SuavBranding}>
					<div className={styles.content}>
						<p className={styles.SuavBrandingTextFilled}>suav</p>
						<p className={styles.SuavBrandingTextOutlined}>suav</p>
						<p className={styles.SuavBrandingTextFilled}>suav</p>
						<p className={styles.SuavBrandingTextOutlined}>suav</p>
						<p className={styles.SuavBrandingTextFilled}>suav</p>
						<p className={styles.SuavBrandingTextOutlined}>suav</p>
						<p className={styles.SuavBrandingTextFilled}>suav</p>
						<p className={styles.SuavBrandingTextOutlined}>suav</p>
						<p className={styles.SuavBrandingTextFilled}>suav</p>
						<p className={styles.SuavBrandingTextOutlined}>suav</p>
					</div>
				</div>
			</div>
			<div className={styles.Banner}></div>
		</section>
	);
}
