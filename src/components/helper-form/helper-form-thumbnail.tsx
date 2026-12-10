import { ProfileThumbnail } from '@/components/profile-thumbnail';
import { helperRoles } from '@/data/helper-roles';

import type { Ref } from 'react';
import type { UseFormReturn } from 'react-hook-form';

import type { HelperFormValues } from './helper-form-schema';

const VIEWFINDER_CORNERS = [
	'top-8 left-8 border-t-4 border-l-4',
	'top-8 right-8 border-t-4 border-r-4',
	'bottom-8 left-8 border-b-4 border-l-4',
	'bottom-8 right-8 border-b-4 border-r-4',
];

/** Camera viewfinder corner brackets drawn over the photo. */
const Viewfinder = () => (
	<>
		{VIEWFINDER_CORNERS.map(position => (
			<div
				key={position}
				className={`absolute size-12 border-green ${position}`}
			/>
		))}
	</>
);

interface HelperFormThumbnailProps {
	readonly form: UseFormReturn<HelperFormValues>;
	readonly ref: Ref<HTMLDivElement>;
}

export const HelperFormThumbnail = ({
	form,
	ref,
}: HelperFormThumbnailProps) => {
	const values = form.watch();
	const role = helperRoles[values.role];

	return (
		<ProfileThumbnail
			ref={ref}
			label={role.label}
			firstName={values.firstName}
			lastName={values.lastName}
			headline={values.headline || role.defaultHeadline}
			subline={values.handle}
			city={values.city}
			date={values.date}
			photo={values.photo}
			photoOverlay={role.viewfinder && <Viewfinder />}
		/>
	);
};
