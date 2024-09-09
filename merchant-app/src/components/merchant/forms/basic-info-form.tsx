'use client';
import React, { FC, useEffect, useState } from 'react';
import { FaCheckCircle } from 'react-icons/fa';
import { CgUnavailable } from 'react-icons/cg';
import { useFormik } from 'formik';
import { Icon } from '@iconify/react';
import { BasicInfoValidate } from '@/lib/validate';
import styles from '@/components/merchant/forms/form.module.css';
import { Button } from '@/components/button';
import { debounce } from '@/lib/debounce';
import { toast } from 'sonner';
import { updateMerchantBasicInfo } from '@/app/actions';
import { Loader2 } from 'lucide-react';
// import { getMerchantProfile } from '@/app/actions';
// import { toast } from 'sonner';

interface LocationCoordinates {
	latitude: number;
	longitude: number;
}

export interface InputValuesType {
	name: string;
	username: string;
	email: string;
	profession: string;
	street: string;
	city: string;
	country: string;
	bio: string;
	coordinates: LocationCoordinates | null;
}

interface BasicInfoFormProps {
	name: string;
	profession: string;
	username: string;
	bio: string;
}

const BasicInfoForm = ({
	...basic_info
}: {
	name: string;
	username: string;
	bio: string;
	profession: string;
}) => {
	const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

	const formik = useFormik({
		initialValues: {
			name: basic_info.name,
			profession: basic_info.profession,
			username: basic_info.username,
			bio: basic_info.bio,
		},
		validate: BasicInfoValidate,
		onSubmit: async (values) => {
			setIsSubmitting(true);
			const toastId = toast('Suav');
			const data = {
				name: values.name,
				username: values.username,
				profession: values.profession,
				bio: values.bio,
			};

			toast.loading('Updating Profile Information...', { id: toastId });
			const result = await updateMerchantBasicInfo(data);
			if (result.error) {
				toast.error(`Error: ${result.status}`, {
					id: toastId,
					description: JSON.stringify(result.message),
				});

				setIsSubmitting(false);
			} else {
				toast.success('Profile Updated Successfully', {
					id: toastId,
				});
				setIsSubmitting(false);
			}
		},
	});

	const [loading, setLoading] = React.useState(false);
	const [usernameAvailable, setUsernameAvailable] = React.useState(true);

	const debouncedCheckUsername = debounce(async (newUsername: string) => {
		setLoading(true);
		try {
			const response = await fetch(
				`/api/username/check-availability/${newUsername}`,
				{ method: 'GET' }
			);
			if (!response.ok)
				throw new Error('Failed to check username availability');
			const result = await response.json();
			setUsernameAvailable(result.data.available);
		} catch (error) {
			console.error('Error checking username availability:', error);
		} finally {
			setLoading(false);
		}
	}, 500);

	useEffect(() => {
		if (formik.values.username) {
			debouncedCheckUsername(formik.values.username);
		}
	}, [formik.values.username]);

	return (
		<form
			className={styles.OverviewInputsContainer}
			onSubmit={formik.handleSubmit}
		>
			{/* Input fields for name, username, profession, description */}
			<div className={styles.HeadingBox}>
				<h3 className={styles.OverviewFormHeading}>Basic Information</h3>
			</div>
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
					<FaCheckCircle
						color='#00bfcc'
						size={20}
						className={styles.StyledCheckingValidity}
					/>
				) : (
					<CgUnavailable
						color='#AD0000'
						size={20}
						className={styles.StyledCheckingValidity}
					/>
				)}
				{/* {loading ? (
					<div className={styles.StyledLoader}>
						<span />
					</div>
				) : usernameAvailable ? (
					<Icon icon='icon-park-solid:check-one' width='10' height='10' />
				) : (
					<Icon icon='gg:unavailable' width='10' height='10' />
				)} */}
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
			{/* Update Button */}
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
				{/* <Button type='submit'>Update</Button> */}
			</div>
		</form>
	);
};

export default BasicInfoForm;
