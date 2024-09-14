import React from 'react';

interface CircularProgressBarProps {
	progress: number;
	size?: number;
	strokeWidth?: number;
	circleColor?: string;
	progressColor?: string;
	textColor?: string;
}

export default function CircularProgress({
	progress,
	size = 120,
	strokeWidth = 10,
	circleColor = 'white',
	textColor = 'hsl(var(--foreground))',
}: CircularProgressBarProps) {
	const radius = (size - strokeWidth) / 2;
	const circumference = radius * 2 * Math.PI;
	const offset = circumference - (progress / 100) * circumference;

	return (
		<div className='relative inline-flex items-center justify-center'>
			<svg width={size} height={size} className='transform'>
				<defs>
					<linearGradient
						id='progressGradient'
						x1='0%'
						y1='0%'
						x2='100%'
						y2='0%'
					>
						<stop offset='0%' stopColor='#ff4bff' /> {/* End color */}
						<stop offset='50%' stopColor='#7d40ff' /> {/* Mid color */}
						<stop offset='100%' stopColor='#00bfcc' /> {/* Start color */}
					</linearGradient>
				</defs>
				<circle
					cx={size / 2}
					cy={size / 2}
					r={radius}
					stroke={circleColor}
					strokeWidth={strokeWidth}
					fill='none'
				/>
				<circle
					cx={size / 2}
					cy={size / 2}
					r={radius}
					stroke='url(#progressGradient)' // Reference the gradient here
					strokeWidth={strokeWidth}
					strokeDasharray={circumference}
					strokeDashoffset={offset}
					fill='none'
					strokeLinecap='round'
					className='transition-all duration-500 ease-in-out'
				/>
			</svg>

			<div
				className='absolute text-xl font-semibold'
				style={{ color: textColor }}
			>
				{Math.round(progress)}%
			</div>
		</div>
	);
}
