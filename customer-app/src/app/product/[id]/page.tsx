import React from 'react';

export default async function ProductPage({
	params: { id },
}: {
	params: { id: string };
}) {
	return (
		<>
			<span className='font-bold text-4xl'>Product {id}</span>
		</>
	);
}
