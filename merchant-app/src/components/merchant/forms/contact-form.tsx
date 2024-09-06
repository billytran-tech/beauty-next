import React, { FC } from 'react';
import { Button } from '@/components/button';
import styles from './form.module.css';

interface LocationCoordinates {
	latitude: number;
	longitude: number;
}

export type InputValuesType = {
	name: string;
	username: string;
	email: string;
	profession: string;
	street: string;
	city: string;
	country: string;
	description: string;
	coordinates: LocationCoordinates | null;
};
interface OverviewInputsProps {
	inputValues: InputValuesType;
}

const ContactInputsForm: FC = () => {
	const email = '';
	return (
		<form className={styles.OverviewInputsContainer}>
			<div className={styles.HeadingBox}>
				<h3 className={styles.OverviewFormHeading}>Contact Information</h3>
			</div>
			<div className={styles.InputBox}>
				<label htmlFor='email' className={styles.OverviewLabel}>
					Email
				</label>
				<input
					disabled
					className={styles.OverviewInput}
					type='text'
					id='email'
					name='email'
					placeholder='hello@suavbeauty.com'
					value={email}
				/>
			</div>
			<div className={styles.InputBox}>
				<label htmlFor='contact' className={styles.OverviewLabel}>
					Contact Number
				</label>
				<input
					disabled
					className={styles.OverviewInput}
					type='text'
					id='contact'
					name='contact'
					placeholder=''
				/>
			</div>

			<div className={styles.ButtonContainer}>
				<Button>Update</Button>
			</div>
		</form>
	);
};
export default ContactInputsForm;
