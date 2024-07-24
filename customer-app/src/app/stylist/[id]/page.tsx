import React from 'react';

export default async function StylistPage({
	params: { id },
}: {
	params: { id: string };
}) {
	return (
		<>
			<span className='font-bold text-4xl'>Stylist {id}</span>
		</>
	);
}
