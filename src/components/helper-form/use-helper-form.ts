import { zodResolver } from '@hookform/resolvers/zod';
import { useRef } from 'react';
import { useForm } from 'react-hook-form';

import { helperRoles } from '@/data/helper-roles';
import { exportElementAsImage } from '@/lib/export-element-as-image';

import { helperFormSchema } from './helper-form-schema';

export const useHelperForm = () => {
	const thumbnailRef = useRef<HTMLDivElement>(null);
	const form = useForm({
		defaultValues: {
			role: 'photographer',
			firstName: '',
			lastName: '',
			headline: '',
			handle: '',
		},
		resolver: zodResolver(helperFormSchema),
		mode: 'onChange',
	});

	const isCompleted = form.formState.isValid;

	const handleThumbnailExport = form.handleSubmit(
		async ({ role, firstName, lastName, city }) => {
			if (!thumbnailRef.current) return;

			const fullName = [firstName, lastName].filter(Boolean).join(' ');

			await exportElementAsImage(
				thumbnailRef.current,
				`meet.js ${city} ${helperRoles[role].label.toLowerCase()} ${fullName}`,
			);
		},
	);

	return { isCompleted, form, thumbnailRef, handleThumbnailExport };
};
