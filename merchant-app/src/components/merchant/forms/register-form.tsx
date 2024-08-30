'use client';
import React, { FC, useEffect, useRef } from 'react';
import { useFormik } from 'formik';
import { Icon } from '@iconify/react';

import { RegisterValidate } from '@/lib/validate';
import styles from '@/components/merchant/forms/form.module.css';

interface LocationCoordinates {
	latitude: number;
	longitude: number;
}

const RegisterForm: FC = () => {
	const formik = useFormik({
		initialValues: {
			username: '',
			name: '',
			profession: '',
			location: {
				coordinates: {
					longitude: 0,
					latitude: 0,
				},
				country: '',
				city: '',
				street_address: '',
			},
			bio: '',
		},

		validate: RegisterValidate,
		onSubmit: async (values) => {},
	});

	const [loading, setLoading] = React.useState(false);
	const [usernameAvailable, setUsernameAvailable] = React.useState(true);

	return (
		// <div className={styles.OverviewInputsContainer}>
		<form
			className={styles.OverviewInputsContainer}
			onSubmit={formik.handleSubmit}
		>
			<div className={styles.HeadingBox}>
				<h3 className={styles.OverviewFormHeading}>Register Below</h3>
			</div>

			{/* Input fields for name, username, profession, description */}
			{/* Name Field */}
			<div className={styles.InputBox}>
				<label htmlFor='name' className={styles.OverviewLabel}>
					Name
				</label>
				<input
					className={styles.OverviewInput}
					id='name'
					placeholder='Name'
					{...formik.getFieldProps('name')}
				/>
				{formik.touched.name && formik.errors.name && (
					<span className={styles.ErrorSpan}>{formik.errors.name}</span>
				)}
			</div>
			{/* Username Field */}
			<div className={styles.InputBox}>
				<label htmlFor='username' className={styles.OverviewLabel}>
					Username
				</label>
				<input
					className={styles.OverviewInput}
					id='username'
					placeholder='Username'
					{...formik.getFieldProps('username')}
				/>
				{loading ? (
					<div className={styles.StyledLoader}>
						<span />
					</div>
				) : usernameAvailable ? (
					<Icon icon='icon-park-solid:check-one' width='10' height='10' />
				) : (
					<Icon icon='gg:unavailable' width='10' height='10' />
				)}
				{/* Display error message if any */}
				{formik.touched.username && formik.errors.username && (
					<span className={styles.ErrorSpan}>{formik.errors.username}</span>
				)}
				<div className={styles.InputBoxUsername}>
					<p>suavbeauty.com/{formik.values.username}</p>
				</div>
			</div>

			{/* Profession Field */}
			<div className={styles.InputBox}>
				<label htmlFor='profession' className={styles.OverviewLabel}>
					Profession
				</label>
				<input
					className={styles.OverviewInput}
					id='profession'
					placeholder='Profession'
					{...formik.getFieldProps('profession')}
				/>
				{formik.touched.profession && formik.errors.profession && (
					<span className={styles.ErrorSpan}>{formik.errors.profession}</span>
				)}
			</div>

			{/* Description Field */}
			<div className={styles.DescriptionInputBox}>
				<label htmlFor='description' className={styles.OverviewLabel}>
					Description
				</label>
				<textarea
					className={styles.OverviewDescriptionInput}
					id='description'
					// name='description'
					placeholder='Tell the world about you'
					{...formik.getFieldProps('bio')}
				/>
				{formik.errors.bio && formik.touched.bio ? (
					<span className={styles.ErrorSpan}>{formik.errors.bio}</span>
				) : (
					<></>
				)}
			</div>

			{/* Other input fields similar to username field */}
			<div className={styles.InputBox}>
				<label
					htmlFor='location.street_address'
					className={styles.OverviewLabel}
				>
					Street <span style={{ color: '#d4dee9' }}>(Optional)</span>
				</label>
				<div style={{ width: '100%' }}>
					<input
						className={styles.OverviewInput}
						type='text'
						id='location.street_address'
						placeholder='Street Address'
						{...formik.getFieldProps('location.street_address')}
					/>
				</div>
			</div>

			<div className={styles.InputBox}>
				<label htmlFor='location.city' className={styles.OverviewLabel}>
					City
				</label>
				<div style={{ width: '100%' }}>
					<input
						className={styles.OverviewInput}
						type='text'
						id='location.city'
						placeholder='City'
						{...formik.getFieldProps('location.city')}
					/>
				</div>
			</div>
			{/* Update Button */}
			<div className={styles.ButtonContainer}>
				{/* <ButtonMolecule
						variant={ButtonVariant.TURQUOISE}
						size={Size.SMALL}
						// state={ButtonState.LOADING}
						// onClick={() => console.log(formik.values)}
						text='Complete Registration'
						type='submit'
					/> */}
			</div>
		</form>
	);
};

export default RegisterForm;
