'use client';
import React, { FC } from 'react';
import {
	InputOTP,
	InputOTPGroup,
	InputOTPSeparator,
	InputOTPSlot,
} from '@/components/input-otp';
import { Icon } from '@iconify/react';
import { Button } from '@/components/button';
import { toast } from 'sonner';
import { useFormik } from 'formik';
import { sendVerificationCode, submitVerificationCode } from '@/app/actions';
import SuavLogo from '@/components/suav-logo';
import EditPhoneNumber from './edit-phone-number';

const VerifyPhone = ({ country_code }: { country_code: string }) => {
	const promise = () =>
		new Promise((resolve) =>
			setTimeout(() => resolve({ name: 'Sonner' }), 500)
		);

	const formik = useFormik({
		initialValues: {
			code: '',
		},
		onSubmit: async (values) => {
			const data_to_submit = {
				code: values.code,
			};
			if (values.code.length === 6) {
				// toast.info('You submitted the following values:', {
				// 	description: JSON.stringify(values),
				// });
				const result = await submitVerificationCode(data_to_submit);

				if (result.error) {
					toast.error(`Error: ${result.status}`, {
						description: JSON.stringify(result.message),
					});
				} else {
					const string_unsuccessfull = JSON.stringify({
						message: 'Verification Not Succesful',
					});
					const string_successful = JSON.stringify({
						message: 'Verification Successful',
					});

					if (result.message === string_unsuccessfull) {
						toast.error(JSON.stringify(result.message));
					} else {
						toast.success(JSON.stringify(result.message));
					}
				}
			} else {
				toast.error('Error', {
					description: 'Code must be 6 digits long.',
				});
			}
		},
	});

	const handleReSend = async () => {
		formik.setFieldValue('code', '');
		const toastId = toast('Sonner');
		toast.loading('Sending verification code...', { id: toastId });

		const result = await sendVerificationCode();
		if (result.error) {
			toast.error('Error: Failed To Send Code', {
				id: toastId,
				description:
					'We are unable to send you a verification request at this time.',
			});
		} else {
			toast.success('Verification Code Sent Succesfully', {
				id: toastId,
			});
		}
	};
	return (
		<form
			className='h-fit space-y-4 flex flex-col items-center min-w-[250px] w-full max-w-[420px] mt-2 shadow-md p-5 rounded-lg border'
			onSubmit={formik.handleSubmit}
		>
			<div className='flex items-center justify-center flex-col space-y-2'>
				<SuavLogo />
				<h3 className='font-semibold text-2xl'>Verify Phone Number</h3>
			</div>
			<div className='flex flex-col items-center '>
				<Icon
					icon='mdi:message-text-lock'
					width='40'
					height='40'
					className='text-[#00bfcc]'
				/>
				<p className='text-[#3b3c4b]'>
					A verification code has been sent to you
				</p>
				<EditPhoneNumber country_code={country_code} />
			</div>

			<div className='flex flex-col p-3 items-center '>
				<InputOTP
					maxLength={6}
					onChange={(e) => formik.setFieldValue('code', e)}
					value={formik.values.code}
				>
					<InputOTPGroup>
						<InputOTPSlot className='h-10 w-10 text-lg' index={0} />
						<InputOTPSlot className='h-10 w-10 text-lg' index={1} />
						<InputOTPSlot className='h-10 w-10 text-lg' index={2} />
					</InputOTPGroup>
					<InputOTPSeparator />
					<InputOTPGroup>
						<InputOTPSlot className='h-10 w-10 text-lg' index={3} />
						<InputOTPSlot className='h-10 w-10 text-lg' index={4} />
						<InputOTPSlot className='h-10 w-10 text-lg' index={5} />
					</InputOTPGroup>
				</InputOTP>
				<p className='text-xs text-center text-gray-500'>
					Enter your one-time password
				</p>
			</div>
			<Button disabled={formik.values.code.length !== 6}>Submit</Button>
			<p className='text-[#3b3c4b] text-xs font-light'>
				Didn&apos;t Receive Code?{' '}
				<button
					type='button'
					className='underline text-[#00bfcc] cursor-pointer'
					onClick={handleReSend}
				>
					Resend
				</button>
			</p>
		</form>
	);
};

export default VerifyPhone;
