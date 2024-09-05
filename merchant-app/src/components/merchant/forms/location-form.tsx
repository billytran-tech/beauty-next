'use client';
import React, { FC, useEffect, useRef, useState } from 'react';
import { useFormik } from 'formik';
import { LocationInfoValidate } from '@/lib/validate';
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

const libraries = ['places']; // Define libraries

const LocationInputsForm = ({
	...location_info
}: {
	street_address: string;
	city: string;
	country: string;
}) => {
	const [loading, setLoading] = useState<boolean>(false);
	const formik = useFormik({
		initialValues: {
			street_address: location_info.street_address,
			city: location_info.city,
			country: location_info.country,
			coordinates: {
				latitude: 0,
				longitude: 0,
			},
		},
		validate: LocationInfoValidate,
		onSubmit: async (values) => {},
	});

	return (
		<form
			className={styles.OverviewInputsContainer}
			onSubmit={formik.handleSubmit}
		>
			{' '}
			<div className={styles.HeadingBox}>
				<h3 className={styles.OverviewFormHeading}>Location Information</h3>
			</div>
			<div className={styles.InputBox}>
				<label htmlFor='street' className={styles.OverviewLabel}>
					Street <span style={{ color: '#d4dee9' }}>(Optional)</span>
				</label>
				<div style={{ width: '100%' }}>
					<input
						className={styles.OverviewInput}
						type='text'
						id='street'
						placeholder='Street Address'
						{...formik.getFieldProps('street_address')}
					/>
				</div>
			</div>
			<div className={styles.InputBox}>
				<label htmlFor='city' className={styles.OverviewLabel}>
					City
				</label>
				<div style={{ width: '100%' }}>
					<input
						className={styles.OverviewInput}
						type='text'
						id='city'
						placeholder='City'
						{...formik.getFieldProps('city')}
					/>
					{formik.touched.city && formik.errors.city && (
						<span className={styles.ErrorSpan}>{formik.errors.city}</span>
					)}
				</div>
			</div>
			<div className={styles.InputBox}>
				<label htmlFor='country' className={styles.OverviewLabel}>
					Country
				</label>
				<input
					className={styles.OverviewInput}
					type='text'
					id='country'
					placeholder='Country'
					{...formik.getFieldProps('country')}
					disabled // Keep this field disabled as it's filled automatically
				/>
			</div>
			<div className={styles.ButtonContainer}>
				<Button>Update</Button>
			</div>
		</form>
	);
};

export default LocationInputsForm;
