import { zodResolver } from '@hookform/resolvers/zod';
import { useRef } from 'react';
import { useForm } from 'react-hook-form';

import { exportElementAsImage } from '@/lib/export-element-as-image';

import {
	EMPTY_DUO_SPEAKER,
	duoSpeakersFormSchema,
} from './duo-speakers-form-schema';

export const useDuoSpeakersForm = () => {
	const thumbnailRef = useRef<HTMLDivElement>(null);
	const form = useForm({
		defaultValues: {
			speakers: [EMPTY_DUO_SPEAKER, EMPTY_DUO_SPEAKER],
			talkTitle: '',
			talkSubtitle: '',
		},
		resolver: zodResolver(duoSpeakersFormSchema),
		mode: 'onChange',
	});

	const isCompleted = form.formState.isValid;

	const handleThumbnailExport = form.handleSubmit(
		async ({ city, speakers: [first, second] }) => {
			if (!thumbnailRef.current) return;

			await exportElementAsImage(
				thumbnailRef.current,
				`meet.js ${city} speakers ${first.lastName} ${second.lastName}`,
			);
		},
	);

	return { isCompleted, form, thumbnailRef, handleThumbnailExport };
};
