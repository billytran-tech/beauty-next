'use client';
import React, { FC, useEffect, useMemo, useRef } from 'react';
import { useFormik } from 'formik';
import { Loader2 } from 'lucide-react';
import { Icon } from '@iconify/react';
import { FaCheckCircle } from 'react-icons/fa';
import { CgUnavailable } from 'react-icons/cg';
import { RegisterMerchantValidate } from '@/lib/validate';
import { Autocomplete, Libraries, LoadScript } from '@react-google-maps/api';
import styles from '@/components/merchant/forms/form.module.css';
import { Button } from '@/components/button';
import { Check, ChevronsUpDown } from 'lucide-react';

import {
	Command,
	CommandEmpty,
	CommandGroup,
	CommandInput,
	CommandItem,
	CommandList,
} from '@/components/command';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/popover';
import { toast } from 'sonner';
import { debounce } from '@/lib/debounce';
import { registerMerchant } from '@/app/actions';
import SuavLogo from '@/components/suav-logo';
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

const professions = [
	{
		value: 'hair',
		label: 'Hair',
	},
	{
		value: 'barber',
		label: 'Barber',
	},
	{
		value: 'nails',
		label: 'Nails',
	},
	{
		value: 'make-up',
		label: 'Make-Up',
	},
	{
		value: 'skincare',
		label: 'Skin Care',
	},
];

interface Currency {
	code: string;
	symbol: string;
	name: string;
}

interface CountryModel {
	name: string;
	code: string;
	dialing_code: String;
	currency: Currency;
}
interface RegisterMerchantProps {
	country: CountryModel;
}
// Hair, Make-Up, Nails, Barber, Skincare, Tattoo's & Piercings, Brows & Lashes, Waxing, Facials, Massages, Spa, Cosmetic Procedures
const RegisterMerchantForm: FC<RegisterMerchantProps> = ({ country }) => {
	// const libraries = useMemo(() => ['places'], []);
	// const libraries = useMemo(() => ['places'] as const, []);
	const libraries: Libraries = useMemo(() => ['places'], []);
	const [usernameAvailable, setUsernameAvailable] = React.useState(true);
	const [isSubmitting, setIsSubmitting] = React.useState(false);

	const formik = useFormik({
		initialValues: {
			name: '',
			profession: '',
			username: '',
			latitude: 0,
			username_available: usernameAvailable,
			longitude: 0,
			bio: '',
			street_address: '',
			city: '',
		},
		validate: RegisterMerchantValidate,
		onSubmit: async (values) => {
			// console.log(values);
			setIsSubmitting(true);
			const data_to_submit = {
				name: values.name,
				profession: values.profession,
				username: values.username,
				location: {
					coordinates: {
						latitude: values.latitude,
						longitude: values.longitude,
					},
					country: country,
					city: values.city,
					street_address: values.street_address,
				},
				bio: values.bio,
			};
			const result = await registerMerchant(data_to_submit);
			if (result.error) {
				toast.error(`Error: ${result.status}`, {
					description: JSON.stringify(result.message),
				});
				setIsSubmitting(false);
			} else {
				toast.success('Registration Successful', {
					description: 'Redirecting you soon...',
				});
			}
			// toast(
			// 	<div>
			// 		<pre className='mt-2 w-[340px] rounded-md bg-slate-950 p-4'>
			// 			<code className='text-white'>
			// 				{/* {JSON.stringify(values, null, 2)} */}
			// 				{JSON.stringify(data_to_submit, null, 2)}
			// 			</code>
			// 		</pre>
			// 	</div>
			// );
		},
	});

	const [open, setOpen] = React.useState(false);
	const [value, setValue] = React.useState('');

	const googleMapsApiKey = process.env.GOOGLE_MAPS_KEY;

	const autocompleteRef = useRef<google.maps.places.Autocomplete | null>(null);
	const autocompleteCityRef = useRef<google.maps.places.Autocomplete | null>(
		null
	);

	const handleStreetPlaceChanged = () => {
		const place = autocompleteRef.current?.getPlace();
		const address = place?.formatted_address;
		const latitude = place?.geometry?.location?.lat();
		const longitude = place?.geometry?.location?.lng();

		// console.log(`Street Address Coordinates:`, { latitude, longitude }); // Log the coordinates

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
		formik.setFieldValue('longitude', longitude);
		formik.setFieldValue('latitude', latitude);
		formik.setFieldValue('city', city);
		// formik.setFieldValue('country', country);
	};

	const handlePlaceChanged = () => {
		const place = autocompleteCityRef.current?.getPlace();
		const city = place?.formatted_address;
		const latitude = place?.geometry?.location?.lat();
		const longitude = place?.geometry?.location?.lng();

		// console.log(`City Coordinates:`, { latitude, longitude }); // Log the city's coordinates

		formik.setFieldValue('city', city);
	};

	const [loading, setLoading] = React.useState(false);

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
			formik.setFieldValue('username_available', result.data.available);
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
			className='h-fit space-y-4 flex flex-col items-stretch min-w-[250px] w-full max-w-[420px] mt-2 shadow-md p-5 rounded-lg border'
			onSubmit={formik.handleSubmit}
		>
			{/* Input fields for name, username, profession, description */}

			<div className='flex flex-col space-y-2 items-center justify-center pb-5'>
				<SuavLogo />
				<h3 className='font-semibold'>Final Step - Business Profile</h3>
			</div>
			{/* Name Field */}
			<div className={styles.InputBox}>
				<label htmlFor='name' className={styles.OverviewLabel}>
					Business Name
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
				{/* <div className={styles.InputBoxUsername}>
					<p>suavbeauty.com/{formik.values.username}</p>
				</div> */}
			</div>
			<div className='relative h-[65px] flex flex-col justify-center gap-[5px]'>
				<label htmlFor='specialization' className={styles.OverviewLabel}>
					Specialization
				</label>
				<Popover open={open} onOpenChange={setOpen}>
					<PopoverTrigger asChild className=''>
						<Button
							variant='outline'
							role='combobox'
							aria-expanded={open}
							className='w-full h-[44px] justify-between'
						>
							{value
								? professions.find((profession) => profession.value === value)
										?.label
								: 'Specialization'}
							<ChevronsUpDown className='ml-2 h-4 w-4 shrink-0 opacity-50' />
						</Button>
					</PopoverTrigger>
					{/* <PopoverContent className='items-start justify-start p-0 bg-[#f3f3f3] w-40'> */}
					<PopoverContent className=' p-0 bg-white flex items-stretch w-full'>
						<Command className=''>
							<CommandInput placeholder='profession...' />
							<CommandList className=''>
								<CommandEmpty>Profession Not Found.</CommandEmpty>
								<CommandGroup className=''>
									{professions.map((profession) => (
										<CommandItem
											className=''
											key={profession.value}
											value={profession.value}
											onSelect={(currentValue) => {
												setValue(currentValue === value ? '' : currentValue);
												formik.setFieldValue('profession', currentValue);
												setOpen(false);
											}}
										>
											{/* <Check
												className={cn(
													'mr-2 h-4 text-black bg-white border',
													value === profession.value
														? 'opacity-100'
														: 'opacity-100'
												)}
											/> */}
											{profession.label}
										</CommandItem>
									))}
								</CommandGroup>
							</CommandList>
						</Command>
					</PopoverContent>
				</Popover>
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
							onLoad={(autocomplete) =>
								(autocompleteRef.current = autocomplete)
							}
							onPlaceChanged={handleStreetPlaceChanged}
						>
							{/* <div style={{ width: '100%' }}> */}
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
							onLoad={(autocomplete) =>
								(autocompleteCityRef.current = autocomplete)
							}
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
					value={country.name}
					// {...formik.getFieldProps('country')}
					disabled // Keep this field disabled as it's filled automatically
				/>
			</div>

			{/* Other input fields similar to username field */}
			{/* Update Button */}
			<div className={styles.ButtonContainer}>
				<Button disabled={isSubmitting} type='submit'>
					{isSubmitting ? (
						<>
							<Loader2 className='mr-2 h-4 w-4 animate-spin' />
							Please wait
						</>
					) : (
						'Submit'
					)}
				</Button>
			</div>
		</form>
	);
};

export default RegisterMerchantForm;
