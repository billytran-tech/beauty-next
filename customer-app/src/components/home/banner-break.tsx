import React from 'react';
import styles from './homepage.module.css';

export function BannerBreak() {
	return (
		<section className='relative h-96 w-screen overflow-x-clip xl:-ml-24 2xl:-ml-56'>
			<div className={styles.Banner2}>
				{/* <div className={styles.SuavBranding}>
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
						</div> */}
			</div>
			<div className={styles.Banner}></div>
		</section>
	);
}
