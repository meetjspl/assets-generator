import { useRef } from 'react';

import { CityLogo } from '@/components/city-logo';
import { SpeakerPhoto } from '@/components/speaker-photo';
import { getInitials } from '@/lib/get-initials';
import { useFittingNameSize } from '@/lib/use-fitting-name-size';
import { useObjectUrl } from '@/lib/use-object-url';

import type { Ref } from 'react';
import type { UseFormReturn } from 'react-hook-form';

import type {
	NewCityFormValues,
	OrganizerValues,
} from './new-city-form-schema';

interface OrganizerPanelProps {
	readonly organizer?: Partial<OrganizerValues>;
	readonly className?: string;
}

const OrganizerPanel = ({ organizer, className = '' }: OrganizerPanelProps) => {
	const photoUrl = useObjectUrl(organizer?.photo);

	return (
		<div className={`relative overflow-hidden ${className}`}>
			{photoUrl ? (
				<SpeakerPhoto url={photoUrl} />
			) : (
				<div className="flex h-full items-center justify-center text-7xl font-bold">
					{getInitials(organizer?.firstName, organizer?.lastName)}
				</div>
			)}
		</div>
	);
};

interface NewCityFormThumbnailProps {
	readonly form: UseFormReturn<NewCityFormValues>;
	readonly ref: Ref<HTMLDivElement>;
}

export const NewCityFormThumbnail = ({
	form,
	ref,
}: NewCityFormThumbnailProps) => {
	const values = form.watch();
	const [first, second] = values.organizers ?? [];
	const columnRef = useRef<HTMLDivElement>(null);
	const nameSize = useFittingNameSize(
		columnRef,
		JSON.stringify([
			first?.firstName,
			first?.lastName,
			second?.firstName,
			second?.lastName,
			values.city,
		]),
	);

	return (
		<div className="border-primary overflow-auto rounded-lg border-4">
			<article
				ref={ref}
				className="grid aspect-video w-240 grid-cols-2 bg-purple"
			>
				<div
					ref={columnRef}
					className="relative flex flex-col overflow-hidden pt-16 pr-10 pl-25"
				>
					<CityLogo
						city={values.city}
						showHero={values.showHero}
						// Let the hero use part of the right padding, but never touch the photos.
						className="max-w-[calc(100%+1rem)]"
						heroClassName="min-w-0 object-contain object-left-bottom"
					/>
					<p className="mt-8 text-lg font-bold tracking-widest text-blue uppercase">
						New city
					</p>
					<h2 className="mt-2 text-4xl leading-tight font-bold text-white">
						meet.js {values.city}
						<br />
						<span className="text-green">is coming!</span>
					</h2>
					<p className="mt-6 text-lg font-medium text-white/75">Hosted by</p>
					<p className={`${nameSize} leading-tight font-bold text-blue`}>
						{first?.firstName} {first?.lastName}
						<br />
						<span className="text-green">&amp;</span> {second?.firstName}{' '}
						{second?.lastName}
					</p>
				</div>
				<div className="relative grid grid-cols-2">
					<OrganizerPanel organizer={first} className="bg-white text-purple" />
					<OrganizerPanel organizer={second} className="bg-blue text-white" />
					<div className="absolute top-24 -left-3 h-24 w-3 bg-green" />
					<div className="absolute bottom-20 -left-8 h-10 w-16 bg-blue" />
					<div className="absolute right-0 bottom-24 h-24 w-3 bg-green" />
					<div className="absolute top-20 right-0 h-10 w-8 bg-blue" />
					{/* Full-height seam between the two photos. */}
					<div className="absolute inset-y-0 left-1/2 w-2 -translate-x-1/2 bg-green" />
				</div>
			</article>
		</div>
	);
};
