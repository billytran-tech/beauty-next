'use client';
import React, { FC } from 'react';
import { Loader2 } from 'lucide-react';

import { useFormik } from 'formik';
import { Icon } from '@iconify/react';
import { RegisterUserValidate } from '@/lib/validate';
import { Button } from '@/components/button';
import { Check, ChevronsUpDown } from 'lucide-react';
import { cn } from '@/lib/utils';

import styles from '@/components/merchant/forms/form.module.css';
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
import { registerUser } from '@/app/actions';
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
const country_objects = [
	{
		name: 'South Africa',
		code: 'ZA',
		dialing_code: '+27',
		currency: {
			code: 'ZAR',
			symbol: 'R',
			name: 'South African Rand',
		},
	},
	{
		name: 'Canada',
		code: 'CA',
		dialing_code: '+1',
		currency: {
			code: 'CAD',
			symbol: 'CA$',
			name: 'Canadian Dollar',
		},
	},
	{
		name: 'Mozambique',
		code: 'MZ',
		dialing_code: '+258',
		currency: {
			code: 'MZN',
			symbol: 'MTn',
			name: 'Mozambican Metical',
		},
	},
	{
		name: 'India',
		code: 'IN',
		dialing_code: '+91',
		currency: {
			code: 'INR',
			symbol: 'Rs',
			name: 'Indian Rupee',
		},
	},
];

interface Country {
	value: string;
	code: string;
	label: string;
}

// const countries = [
// 	{
// 		value: 'South Africa',
// 		code: 'ZA',
// 		label: '+27 (ZA)',
// 	},
// 	{
// 		value: 'Canada',
// 		code: 'CA',
// 		label: '+1 (CA)',
// 	},
// 	{
// 		value: 'Mozambique',
// 		code: 'MZ',
// 		label: '+258 (MZ)',
// 	},
// 	{
// 		value: 'India',
// 		code: 'IN',
// 		label: '+91 (IN)',
// 	},
// ];
interface SignUpFormProps {
	countries: Country[];
}
const SignUpForm: FC<SignUpFormProps> = ({ countries }) => {
	const [isSubmitting, setIsSubmitting] = React.useState(false);

	const formik = useFormik({
		initialValues: {
			first_name: '',
			last_name: '',
			country_code: '',
			phone_number: 0,
		},
		validate: RegisterUserValidate,
		onSubmit: async (values) => {
			setIsSubmitting(true);

			const data_to_submit = {
				first_name: values.first_name,
				last_name: values.last_name,
				country_code: values.country_code,
				phone_number: values.phone_number,
			};
			const result = await registerUser(data_to_submit);
			if (result.error) {
				toast.error(`Error: ${result.status}`, {
					description: JSON.stringify(result.message),
				});
				setIsSubmitting(false);
			} else {
				toast.success(JSON.stringify(result.message));
			}
		},
	});

	const [open, setOpen] = React.useState(false);
	const [value, setValue] = React.useState('');
	return (
		<form
			className='h-fit space-y-4 flex flex-col items-stretch min-w-[250px] w-full max-w-[420px] mt-2 shadow-md p-5 rounded-lg border'
			onSubmit={formik.handleSubmit}
		>
			<div className='flex items-center justify-center flex-col text-center space-y-2 pb-10'>
				<SuavLogo />
				<h3 className='font-semibold'>Welcome to Suav Beauty</h3>
				<p className='text-sm'>
					Before we get started, we need a few more details to confirm you are a
					real person.
				</p>
			</div>

			<div className={styles.InputBox}>
				<label htmlFor='first_name' className={styles.OverviewLabel}>
					First Name
				</label>
				<input
					className={styles.OverviewInput}
					id='first_name'
					placeholder='First Name'
					{...formik.getFieldProps('first_name')}
				/>
				{formik.touched.first_name && formik.errors.first_name && (
					<span className={styles.ErrorSpan}>{formik.errors.first_name}</span>
				)}
			</div>
			<div className={styles.InputBox}>
				<label htmlFor='last_name' className={styles.OverviewLabel}>
					Last Name
				</label>
				<input
					className={styles.OverviewInput}
					id='last_name'
					placeholder='Last Name'
					{...formik.getFieldProps('last_name')}
				/>
				{formik.touched.last_name && formik.errors.last_name && (
					<span className={styles.ErrorSpan}>{formik.errors.last_name}</span>
				)}
			</div>

			<div className='w-full flex space-x-1 mt-[10px] '>
				<div className='relative h-[65px] flex flex-col justify-center gap-[5px]'>
					<label htmlFor='country' className={styles.OverviewLabel}>
						Country
					</label>
					<Popover open={open} onOpenChange={setOpen}>
						<PopoverTrigger asChild className=''>
							<Button
								variant='outline'
								role='combobox'
								aria-expanded={open}
								className='w-32 h-[44px] justify-between'
							>
								{value
									? countries.find((country) => country.value === value)?.label
									: 'Country'}
								<ChevronsUpDown className='ml-2 h-4 w-4 shrink-0 opacity-50' />
							</Button>
						</PopoverTrigger>
						{/* <PopoverContent className='items-start justify-start p-0 bg-[#f3f3f3] w-40'> */}
						<PopoverContent className='items-start justify-start p-0 bg-white w-32'>
							<Command className=''>
								<CommandInput placeholder='Country...' />
								<CommandList className=''>
									<CommandEmpty>Country Not Found.</CommandEmpty>
									<CommandGroup className=''>
										{countries.map((country) => (
											<CommandItem
												className=''
												key={country.value}
												value={country.value}
												onSelect={(currentValue) => {
													setValue(currentValue === value ? '' : currentValue);
													formik.setFieldValue(
														'country_code',
														country_objects.find(
															(item) => item.code === country.code
														)?.code
													);
													setOpen(false);
												}}
											>
												{country.label}
											</CommandItem>
										))}
									</CommandGroup>
								</CommandList>
							</Command>
						</PopoverContent>
					</Popover>
				</div>
				<div className={styles.InputBox}>
					<label htmlFor='Phone' className={styles.OverviewLabel}>
						Phone Number
					</label>
					<input
						className={styles.OverviewInput}
						id='phone_number'
						type='number'
						{...formik.getFieldProps('phone_number')}
					/>
				</div>
			</div>
			{/* Username Field */}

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

export default SignUpForm;
