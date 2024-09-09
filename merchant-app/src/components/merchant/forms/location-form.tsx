'use client';
import React, { FC, useEffect, useMemo, useRef, useState } from 'react';
import { useFormik } from 'formik';
import { LocationInfoValidate } from '@/lib/validate';
import { Button } from '@/components/button';
import { Autocomplete, Libraries, LoadScript } from '@react-google-maps/api';
import styles from './form.module.css';
import { toast } from 'sonner';
import { updateMerchantLocationInfo } from '@/app/actions';
import { Loader2 } from 'lucide-react';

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

interface Coordinates {
	latitude: number;
	longitude: number;
}
interface Currency {
	code: string;
	symbol: string;
	name: string;
}

interface Country {
	name: string;
	code: string;
	dialing_code: String;
	currency: Currency;
}

// const libraries = ['places']; // Define libraries

const LocationInputsForm = ({
	...location_info
}: {
	street_address: string;
	city: string;
	country: Country;
}) => {
	const [loading, setLoading] = useState<boolean>(false);
	const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

	const googleMapsApiKey = process.env.GOOGLE_MAPS_KEY;
	const libraries: Libraries = useMemo(() => ['places'], []);

	const autocompleteRef = useRef<google.maps.places.Autocomplete | null>(null);
	const autocompleteCityRef = useRef<google.maps.places.Autocomplete | null>(
		null
	);

	const countryRestriction = {
		country: location_info.country.code,
	};

	const formik = useFormik({
		initialValues: {
			street_address: location_info.street_address,
			city: location_info.city,
			country: location_info.country.name,
			coordinates: {
				latitude: 0,
				longitude: 0,
			},
		},
		validate: LocationInfoValidate,
		onSubmit: async (values) => {
			const toastId = toast('Suav');
			const data_to_submit = {
				country: location_info.country,
				city: values.city,
				coordinates: values.coordinates,
				street_address: values.street_address,
			};

			toast.loading('Updating Location Information...', { id: toastId });
			const result = await updateMerchantLocationInfo(data_to_submit);
			if (result.error) {
				toast.error(`Error: ${result.status}`, {
					id: toastId,
					description: JSON.stringify(result.message),
				});

				setIsSubmitting(false);
			} else {
				toast.success('Location Updated Successfully', {
					id: toastId,
				});
				setIsSubmitting(false);
			}
		},
	});

	const handleStreetPlaceChanged = () => {
		const place = autocompleteRef.current?.getPlace();
		const address = place?.formatted_address;
		const latitude = place?.geometry?.location?.lat();
		const longitude = place?.geometry?.location?.lng();

		let city = '';
		let country = '';

		for (const component of place?.address_components!) {
			if (component.types.includes('locality')) {
				city = component.long_name;
			} else if (component.types.includes('country')) {
				country = component.long_name;
			}
		}

		formik.setFieldValue('street_address', address);
		formik.setFieldValue('coordinates.longitude', longitude);
		formik.setFieldValue('coordinates.latitude', latitude);
		formik.setFieldValue('city', city);
	};

	const handlePlaceChanged = () => {
		const place = autocompleteCityRef.current?.getPlace();
		const city = place?.formatted_address;
		const latitude = place?.geometry?.location?.lat();
		const longitude = place?.geometry?.location?.lng();

		formik.setFieldValue('city', city);
	};

	return (
		<form
			className={styles.OverviewInputsContainer}
			onSubmit={formik.handleSubmit}
		>
			{' '}
			<div className={styles.HeadingBox}>
				<h3 className={styles.OverviewFormHeading}>Location Information</h3>
			</div>
			<LoadScript
				googleMapsApiKey={`${googleMapsApiKey}`}
				libraries={libraries}
			>
				<div className={styles.InputBox}>
					<label htmlFor='street' className={styles.OverviewLabel}>
						Street <span style={{ color: '#d4dee9' }}>(Optional)</span>
					</label>
					<div style={{ width: '100%' }}>
						<Autocomplete
							onLoad={(autocomplete) => {
								autocompleteRef.current = autocomplete;
								autocomplete.setComponentRestrictions(countryRestriction);
							}}
							onPlaceChanged={handleStreetPlaceChanged}
						>
							<input
								className={styles.OverviewInput}
								type='text'
								id='street'
								placeholder='Street Address'
								{...formik.getFieldProps('street_address')}
							/>
						</Autocomplete>
					</div>
				</div>
				<div className={styles.InputBox}>
					<label htmlFor='city' className={styles.OverviewLabel}>
						City
					</label>
					<div style={{ width: '100%' }}>
						<Autocomplete
							onLoad={(autocomplete) => {
								autocompleteCityRef.current = autocomplete;
								autocomplete.setComponentRestrictions(countryRestriction);
							}}
							onPlaceChanged={handlePlaceChanged}
						>
							<input
								className={styles.OverviewInput}
								type='text'
								id='city'
								placeholder='City'
								{...formik.getFieldProps('city')}
							/>
						</Autocomplete>

						{formik.touched.city && formik.errors.city && (
							<span className={styles.ErrorSpan}>{formik.errors.city}</span>
						)}
					</div>
				</div>
			</LoadScript>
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
				<Button className='' disabled={isSubmitting} type='submit'>
					{isSubmitting ? (
						<>
							<Loader2 className='mr-2 h-4 w-4 animate-spin' />
							Please wait
						</>
					) : (
						'Update'
					)}
				</Button>
				{/* <Button>Update</Button> */}
			</div>
		</form>
	);
};

export default LocationInputsForm;
