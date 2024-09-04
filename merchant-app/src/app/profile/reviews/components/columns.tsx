'use client';

import { ColumnDef } from '@tanstack/react-table';

export type Review = {
	name: string;
	review: string;
	service: string;
	images: string[];
	rating: number;
	published: boolean;
};

export const columns: ColumnDef<Review>[] = [
	{
		accessorKey: 'name',
		header: 'Customer Name',
	},
	{
		accessorKey: 'review',
		header: 'Customer Emotions',
	},
	{
		accessorKey: 'service',
		header: 'Service',
	},
	{
		accessorKey: 'images',
		header: 'Images',
	},
	{
		accessorKey: 'rating',
		header: 'Rating',
	},
	{
		accessorKey: 'published',
		header: 'Publish Status',
	},
];
