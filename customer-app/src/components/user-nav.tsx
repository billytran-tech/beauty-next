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
import { Icon } from '@iconify/react';
import Link from 'next/link';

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
						<Link
							href='/profile'
							className='flex flex-row items-center space-x-2'
						>
							<Icon icon='lucide:user' className='w-4 h-4 mr-2' />
							<span>My Profile</span>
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
					<Link href='#' className='flex flex-row items-center space-x-2'>
						<Icon icon='lucide:power' className='w-4 h-4 mr-2' />
						<span>Log out</span>
					</Link>
				</DropdownMenuItem>
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
