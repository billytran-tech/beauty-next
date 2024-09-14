'use client';

import React, { useState, useRef } from 'react';
import { Button } from '@/components/button';
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from '@/components/dialog';
import {
	Play,
	Pause,
	Volume2,
	VolumeX,
	Maximize,
	CirclePlay,
} from 'lucide-react';

interface VideoPlayerDialogProps {
	src: string;
}

export default function VideoPlayerDialog() {
	const [isPlaying, setIsPlaying] = useState(false);
	const [isMuted, setIsMuted] = useState(false);
	const videoRef = useRef<HTMLVideoElement>(null);

	const togglePlay = () => {
		if (videoRef.current) {
			if (isPlaying) {
				videoRef.current.pause();
			} else {
				videoRef.current.play();
			}
			setIsPlaying(!isPlaying);
		}
	};

	const toggleMute = () => {
		if (videoRef.current) {
			videoRef.current.muted = !isMuted;
			setIsMuted(!isMuted);
		}
	};

	const toggleFullscreen = () => {
		if (videoRef.current) {
			if (document.fullscreenElement) {
				document.exitFullscreen();
			} else {
				videoRef.current.requestFullscreen();
			}
		}
	};

	// if (!src) {
	// 	return <div>Error: No video source provided</div>;
	// }

	return (
		<Dialog>
			<DialogTrigger asChild>
				<Button variant='outline' className='w-full h-12 md:w-56 space-x-2'>
					<CirclePlay /> <span>Meet Your Customer</span>
				</Button>
			</DialogTrigger>
			<DialogContent className='sm:max-w-[720px] backdrop-blur-lg border-none shadow-none'>
				<DialogHeader>
					{/* <DialogTitle>Video Player</DialogTitle> */}
				</DialogHeader>
				<div className='mt-4'>
					<video
						ref={videoRef}
						className='w-full rounded-lg'
						src='https://suavmedia.blob.core.windows.net/suav-media-uploads/tshiamo_test/intro-videos/SB20231002185359d0b3ab11Suav__-_Tap_into_your_beauty.mp4'
						onPlay={() => setIsPlaying(true)}
						onPause={() => setIsPlaying(false)}
						controls
						controlsList='nodownload'
					>
						Your browser does not support the video tag.
					</video>
					<div className='mt-4 flex justify-center space-x-2'>
						<Button onClick={togglePlay}>
							{isPlaying ? (
								<Pause className='h-4 w-4 mr-2' />
							) : (
								<Play className='h-4 w-4 mr-2' />
							)}
							{isPlaying ? 'Pause' : 'Play'}
						</Button>
						<Button onClick={toggleMute}>
							{isMuted ? (
								<VolumeX className='h-4 w-4 mr-2' />
							) : (
								<Volume2 className='h-4 w-4 mr-2' />
							)}
							{isMuted ? 'Unmute' : 'Mute'}
						</Button>
						{/* <Button onClick={toggleFullscreen}>
							<Maximize className='h-4 w-4 mr-2' />
							Fullscreen
						</Button> */}
					</div>
				</div>
			</DialogContent>
		</Dialog>
	);
}

// <ReactPlayer
// 									// Disable download button
// 									config={{
// 										file: { attributes: { controlsList: 'nodownload' } },
// 									}}
// 									// Disable right click
// 									onContextMenu={(e: { preventDefault: () => void }) =>
// 										e.preventDefault()
// 									}
// 									url='https://suavmedia.blob.core.windows.net/suav-media-uploads/tshiamo_test/intro-videos/SB20231002185359d0b3ab11Suav__-_Tap_into_your_beauty.mp4'
// 									controls={true}
// 									height={300}
// 									width={420}
// 									style={{
// 										borderRadius: '20px',
// 										backgroundColor: 'black',
// 										padding: '10px 1px',
// 									}}
// 								/>
