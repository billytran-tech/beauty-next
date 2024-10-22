import React from 'react';
// import styles from './homepage.module.css';
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from '@/components/accordion';

export function FAQSection() {
	return (
		<section className='bg-[#f9fafb] -ml-[1rem] px-4 md:grid md:grid-cols-2 md:p-10 w-screen xl:-ml-[7rem] 2xl:-ml-[15rem]'>
			{/* heading */}
			<div className='flex flex-col items-center justify-center space-y-4 md:items-start md:justify-start md:border-r-2 border-[#00bfcc] md:pl-16'>
				<p className='font-semibold text-xl self-stretch sm:text-2xl lg:text-3xl text-center md:text-start'>
					Have a question?
				</p>

				<p className='text-[#6e7082]'>We got you covered!</p>
			</div>

			{/* <div className='hidden md:block border-r-2 border-[#00bfcc]' /> */}

			<div className='space-y-2 md:pl-3'>
				<p className='text-[#00bfcc] font-bold text-xl '>Top Questions:</p>

				{/* Question Accordions */}
				{FAQQuestions.map((item, index) => (
					<Accordion type='single' collapsible key={index}>
						<AccordionItem value='key' className=''>
							<AccordionTrigger className='bg-white font-semibold rounded-lg px-4 w-full'>
								{item.question}
							</AccordionTrigger>
							<AccordionContent>{item.answer}</AccordionContent>
						</AccordionItem>
					</Accordion>
				))}
			</div>
		</section>
	);
	// return (
	// 	<section className='flex bg-[#f9fafb] w-screen xl:-ml-28 2xl:-ml-60 p-4 lg:p-6'>
	// 		{/* heading */}
	// 		<div className={styles.FAQLeft}>
	// 			<p className={styles.FAQHeading}>Have a question?</p>
	// 			<p className={styles.FAQSecHeading}>We got you covered!</p>
	// 		</div>

	// 		{/* <div className={styles.FAQLine} /> */}

	// 		<div className={styles.FAQRight}>
	// 			<p className={styles.faqSubHeading}>Top Questions:</p>

	// 			{/* Question Accordions */}
	// 			{FAQQuestions.map((item, index) => (
	// 				<div key={index}>
	// 					<Accordion type='single' collapsible key={index}>
	// 						<AccordionItem value='key' className=''>
	// 							<AccordionTrigger className='bg-white font-semibold rounded-lg px-4 w-full'>
	// 								{item.question}
	// 							</AccordionTrigger>
	// 							<AccordionContent>{item.answer}</AccordionContent>
	// 						</AccordionItem>
	// 					</Accordion>
	// 					{/* <Accordion title={item.question}>
	// 									<p>{item.answer}</p>
	// 								</Accordion> */}
	// 				</div>
	// 			))}
	// 		</div>
	// 	</section>
	// );
}

{
	/* <section>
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
				</section> */
}

export const FAQQuestions = [
	{
		question: 'If I become a stylist, will I be employed by Suav?',
		answer:
			'No. The service providers using our platform are partnered with us and not employed by us.',
	},
	{
		question: 'How much does it cost to join?',
		answer:
			'There is no cost to join. Promote your services at no cost all day long.',
	},
	{
		question: 'How can I list my services for sale?',
		answer:
			'Create an account on Suav, complete your profile, and add your services to the platform.',
	},
	{
		question: 'What payment methods are accepted on your platform?',
		answer:
			'Suav supports Visa, Mastercard, Link, Apple Pay, Google Pay, Samsung Pay, Pay by bank EFT (South Africa), American Express, Discover, Debit, and Interac payments.',
	},
	{
		question: 'Is it safe to make transactions on your platform?',
		answer:
			'Yes. Suav partners with payment service providers with PCI DSS Level 1 certified providers. This is the most stringent level of certification in the payments industry.',
	},
	{
		question: 'As a service provider, how often am I paid?',
		answer:
			'Suav provides payouts once a week. Instant payouts are available to merchants in Canada, provided they have a positive wallet balance. Processing times may be affected by weekends and holidays.',
	},
	{
		question:
			'Are there any hidden costs or additional charges I should be aware of?',
		answer:
			'Suav charges a single service fee, which helps us to continue building the platform and providing high quality customer support. ',
	},
	{
		question: 'What happens if the client cancels, do I still get paid?',
		answer:
			'This depends on the cancellation posibility enforced on your profile. Merchants have the ability to set the cancellation policy they would like enforced on their bookings. Check our Cancellation & Refund policy for details.',
	},
	{
		question: 'What if I am running late?',
		answer:
			'Let your stylist know if you are running late, otherwise your appointment will be marked as a no-show and you will be charged.',
	},
	{
		question: 'Can I reschedule my appointment?',
		answer:
			'Yes. Simply click the reschedule button in the app and pick a new date. You will not be charged when rescheduling, if you reschedule within the allowed window set by the merchant.',
	},
	{
		question: 'What if I decide to book with the stylist directly?',
		answer:
			'Suav advises against booking directly to maintain a smooth experience, and ensure you have access to customer support when you need it. Any issues must be resolved directly with the stylist.',
	},
	{
		question: 'Are the stylists qualified to offer a service?',
		answer:
			'Suav works with qualified stylists and enforces a User Code of Conduct. Poor service providers may face penalties or removal from the platform.',
	},
	{
		question: 'How do I tip my stylist?',
		answer:
			'You can tip your stylist through our platform or in cash at the end of your appointment. Tipping via the platform earns you points for future bookings.',
	},
	{
		question: 'Do you have a mobile app, and is it available for my device?',
		answer:
			"We are working on a mobile app. Share your ideas for features with us, and we'll strive to include them.",
	},
	{
		question: 'How can I contact customer support?',
		answer:
			'For any questions or concerns, please join our WhatsApp group for direct access to our team and community experts.',
	},
];
