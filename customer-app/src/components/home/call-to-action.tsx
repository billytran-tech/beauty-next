'use client';
import React from 'react';
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from '@/components/dialog';
import {
	Drawer,
	DrawerContent,
	DrawerFooter,
	DrawerHeader,
	DrawerTitle,
	DrawerTrigger,
} from '@/components/drawer';
import { Button } from '@/components/button';
import { useMediaQuery } from '@/hooks/use-media-query';

import { ExternalLink } from 'lucide-react';
import SuavLogo from '../suav-logo';
import Link from 'next/link';

export function HomePageCallToAction() {
	const [loading, setLoading] = React.useState(true);
	const [open, setOpen] = React.useState<boolean>(false);
	const isDesktop = useMediaQuery('(min-width: 768px)');

	// Handle iframe load event
	const handleIframeLoad = () => {
		setLoading(false);
	};
	if (isDesktop) {
		return (
			<Dialog open={open} onOpenChange={setOpen}>
				<DialogTrigger asChild>
					<Button variant='suav' className='w-full h-12 md:w-56'>
						Get Early Access
					</Button>
				</DialogTrigger>
				<DialogContent className='max-w-[400px] sm:max-w-[450px] md:max-w-[600px] bg-white border-none shadow-none items-center justify-center'>
					<div className='relative min-h-[600px] h-full w-full rounded-md '>
						{loading && (
							<div className='absolute inset-0 flex items-center justify-center bg-background/80'>
								<div className='h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent'></div>
							</div>
						)}
						<iframe
							src='https://9ccbb653.sibforms.com/serve/MUIFAK7CZEMW4JX_zXPQuGfksUPcf6zyTR6xeG9FQx8yhx4hRZnLk-CHWaxMtSw_lyUc_2FqQW0-WHuALRpgop7WX6sZ8xFRZAgSsBUyKL6VBF14DLEqpohMTmoapZR4W5MuF3BHLuwS4IqPna_ZPduWy7I0SJToGTbVk2KGqab3ZYuZRq9jT7g2opNhDfAJNLf0IJ6HPdAxo_QX'
							className='h-full w-[380px] sm:w-[400px] md:w-[580px] m-0 p-0'
							allowFullScreen
							onLoad={handleIframeLoad}
							title='Embedded form'
						/>
					</div>
				</DialogContent>
			</Dialog>
		);
	}
	return (
		<Drawer open={open} onOpenChange={setOpen}>
			<DrawerTrigger asChild>
				<Button variant='suav' className='w-full h-12 md:w-56'>
					Get Early Access
				</Button>
			</DrawerTrigger>
			<DrawerContent className='bg-white w-screen h-[95vh]'>
				<div className='relative min-h-[600px] h-full w-full rounded-md '>
					{loading && (
						<div className='absolute inset-0 flex items-center justify-center bg-background/80'>
							<div className='h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent'></div>
						</div>
					)}
					<iframe
						src='https://9ccbb653.sibforms.com/serve/MUIFADTu-FynG3TrA61MPxi2oDbou0ikaghdtTq3dmMtvHZHzaELxbVyIDogoGFtOw7onYYSk5M8_LGNuBm1uGN1AaJleJ_lO2ZTDqWGMdy3HjaOIvYXem7lMbdZg5CEEQv6f4oP9NG3kZxJ1YId8vGQQPqIUqLRIMSO4MBkcMpQiEgR1_IYaoRYZsw4oEgYITAhb3pB6afa1fab'
						className='h-full w-full'
						allowFullScreen
						onLoad={handleIframeLoad}
						title='Embedded form'
					/>
				</div>
			</DrawerContent>
		</Drawer>
	);
}

// 1. Send Us Your Details Directly
// 2. On WhatsApp Join the Community and Send a Message #EarlyAccessRequest, and you will be added to our waitlist.
// 3. Join the community discord where you can directly engage in conversations about new features and contribute to ensuring Suav Beauty is building the features you want.

function WhatsAppSVG() {
	return (
		<svg role='img' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'>
			<title>WhatsApp</title>
			<path d='M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z' />
		</svg>
	);
}
