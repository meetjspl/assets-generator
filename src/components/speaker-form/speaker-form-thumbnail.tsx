import { ProfileThumbnail } from '@/components/profile-thumbnail';

import type { Ref } from 'react';
import type { UseFormReturn } from 'react-hook-form';

import type { SpeakerFormValues } from './speaker-form-schema';

interface SpeakerFormThumbnailProps {
	readonly form: UseFormReturn<SpeakerFormValues>;
	readonly ref: Ref<HTMLDivElement>;
}

export const SpeakerFormThumbnail = ({
	form,
	ref,
}: SpeakerFormThumbnailProps) => {
	const values = form.watch();

	return (
		<ProfileThumbnail
			ref={ref}
			label="Speaker"
			firstName={values.firstName}
			lastName={values.lastName}
			headline={values.talkTitle}
			subline={values.talkSubtitle}
			city={values.city}
			date={values.date}
			photo={values.photo}
		/>
	);
};
