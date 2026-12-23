import { zodResolver } from '@hookform/resolvers/zod';
import { useRef } from 'react';
import { useForm } from 'react-hook-form';

import { exportElementAsImage } from '@/lib/export-element-as-image';

import { EMPTY_ORGANIZER, newCityFormSchema } from './new-city-form-schema';

export const useNewCityForm = () => {
	const thumbnailRef = useRef<HTMLDivElement>(null);
	const form = useForm({
		defaultValues: {
			organizers: [EMPTY_ORGANIZER, EMPTY_ORGANIZER],
			showHero: true,
		},
		resolver: zodResolver(newCityFormSchema),
		mode: 'onChange',
	});

	const isCompleted = form.formState.isValid;

	const handleThumbnailExport = form.handleSubmit(
		async ({ city, organizers: [first, second] }) => {
			if (!thumbnailRef.current) return;

			await exportElementAsImage(
				thumbnailRef.current,
				`meet.js ${city} new city ${first.lastName} ${second.lastName}`,
			);
		},
	);

	return { isCompleted, form, thumbnailRef, handleThumbnailExport };
};
