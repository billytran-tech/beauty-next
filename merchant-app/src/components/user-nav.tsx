import { Avatar, AvatarFallback, AvatarImage } from '@/components/avatar';
import { Button } from '@/components/button';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from '@/components/dropdown-menu';
import { toast } from 'sonner';

import { Icon } from '@iconify/react';
import Link from 'next/link';
import { signOut } from 'next-auth/react';

const handleLogout = async () => {
	// toast.promise()
	toast.loading('Signing you out.');
	try {
		await signOut({ callbackUrl: '/api/auth/logout' });
	} catch (error) {
		console.error('Logout error:', error);
	}

	// toast(<div>A custom toast with default styling</div>, { duration: 5000 });
	// toast.custom((t) => (
	// 	<div className='border bg-white shadow-md rounded-md h-20 flex space-x-6 items-center p-2'>
	// 		<Avatar className='h-12 w-12'>
	// 			<AvatarImage src='/avatars/02.png' alt='user avatar' />
	// 			<AvatarFallback>TP</AvatarFallback>
	// 		</Avatar>
	// 		<div>
	// 			<p className='font-semibold text-gray-700'>New Booking </p>
	// 			<p className='text-sm text-gray-500'>Service Details [Date] [Time] </p>
	// 		</div>
	// 		<button
	// 			className='text-xs bg-black rounded-md text-white p-1'
	// 			onClick={() => toast.dismiss(t)}
	// 		>
	// 			Dismiss
	// 		</button>
	// 	</div>
	// ));

	// toast.error("Oops! Logout doesn't seem to work.");
	// toast.success('Just Kidding. It Works.');
	// toast.warning('Or maybe it might not be.');
};

// function MyToast() {
//   return <button onClick={() => toast('This is a sonner toast')}>Render my toast</button>;
// }

export function UserNav() {
	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button
					variant='ghost'
					className='relative h-8 w-8 rounded-full border'
				>
					<Avatar className='h-8 w-8'>
						<AvatarImage src='/avatars/02.png' alt='user avatar' />
						<AvatarFallback>TP</AvatarFallback>
					</Avatar>
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent className='w-64 bg-white' align='end' forceMount>
				<DropdownMenuLabel className='font-normal flex flex-row space-x-3 border-b'>
					<Avatar className='h-8 w-8'>
						<AvatarImage src='/avatars/02.png' alt='user avatar' />
						<AvatarFallback>TP</AvatarFallback>
					</Avatar>
					<div className='flex flex-col space-y-1'>
						<p className='text-sm font-medium leading-none'>Suav User</p>
						<p className='text-xs leading-none text-muted-foreground'>
							hello@suavbeauty.com
						</p>
					</div>
				</DropdownMenuLabel>
				<DropdownMenuSeparator />
				<DropdownMenuGroup>
					<DropdownMenuItem>
						<Link href='#' className='flex flex-row items-center space-x-2'>
							<Icon icon='lucide:eye' className='w-4 h-4 mr-2' />
							<span>View as Public</span>
						</Link>
					</DropdownMenuItem>
					<DropdownMenuItem>
						<Link href='/help' className='flex flex-row items-center space-x-2'>
							<Icon icon='lucide:life-buoy' className='w-4 h-4 mr-2' />
							<span>Ping Suav Team for Support</span>
						</Link>
					</DropdownMenuItem>
				</DropdownMenuGroup>
				<DropdownMenuSeparator />
				<DropdownMenuItem>
					<div className='flex flex-row items-center space-x-2'>
						<Icon icon='lucide:power' className='w-4 h-4 mr-2' />
						<button onClick={() => handleLogout()}>Log out</button>
					</div>
				</DropdownMenuItem>
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
