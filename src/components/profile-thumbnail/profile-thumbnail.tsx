import { useRef } from 'react';

import { CityLogo } from '@/components/city-logo';
import { EventFormThumbnailDetails } from '@/components/event-form/event-form-thumbnail/event-form-thumbnail-details';
import { SpeakerPhoto } from '@/components/speaker-photo';
import { formatDate } from '@/lib/date-formatter';
import { getInitials } from '@/lib/get-initials';
import { useFittingTextSize } from '@/lib/use-fitting-text-size';
import { useObjectUrl } from '@/lib/use-object-url';

import type { ReactNode, Ref } from 'react';

const NAME_SIZES = ['text-5xl', 'text-4xl', 'text-3xl'] as const;

interface ProfileThumbnailProps {
	readonly ref: Ref<HTMLDivElement>;
	/** Small uppercase line above the name, e.g. "Speaker" or "Photographer". */
	readonly label: string;
	readonly firstName?: string;
	readonly lastName?: string;
	readonly headline?: string;
	readonly subline?: string;
	readonly city?: string;
	readonly date?: Date;
	readonly photo?: File;
	/** Extra decorations drawn on top of the photo column. */
	readonly photoOverlay?: ReactNode;
}

/** One person on the left (city logo, name, headline), their photo on the right. */
export const ProfileThumbnail = ({
	ref,
	label,
	firstName,
	lastName,
	headline,
	subline,
	city,
	date,
	photo,
	photoOverlay,
}: ProfileThumbnailProps) => {
	const photoUrl = useObjectUrl(photo);
	const columnRef = useRef<HTMLDivElement>(null);
	const nameSize = useFittingTextSize(
		columnRef,
		NAME_SIZES,
		JSON.stringify([firstName, lastName, headline, subline, city]),
	);

	return (
		<div className="border-primary overflow-auto rounded-lg border-4">
			<article
				ref={ref}
				className="grid aspect-video w-240 grid-cols-3 bg-purple"
			>
				<div
					ref={columnRef}
					className="relative col-span-2 flex flex-col overflow-hidden pt-16 pr-10 pl-25"
				>
					<CityLogo city={city} />
					<p className="mt-8 text-lg font-bold tracking-widest text-blue uppercase">
						{label}
					</p>
					<h2 className={`mt-2 ${nameSize} leading-tight font-bold text-white`}>
						{firstName}
						{lastName && (
							<>
								<br />
								{lastName}
							</>
						)}
					</h2>
					{headline && (
						<p className="mt-6 line-clamp-2 shrink-0 text-2xl font-bold text-blue">
							{headline}
						</p>
					)}
					{subline && (
						<p className="mt-1 line-clamp-2 shrink-0 text-lg font-medium text-white/75">
							{subline}
						</p>
					)}
					{/* The city is already shown under the logo, so only the date goes here. */}
					<EventFormThumbnailDetails
						details={date ? formatDate(date) : ''}
						className="mt-auto mb-14 shrink-0"
					/>
				</div>
				<div className="relative col-span-1">
					{photoUrl ? (
						<SpeakerPhoto url={photoUrl} />
					) : (
						<div className="flex h-full items-center justify-center bg-white text-8xl font-bold text-purple">
							{getInitials(firstName, lastName)}
						</div>
					)}
					{photoOverlay}
					<div className="absolute top-24 -left-3 h-24 w-3 bg-green" />
					<div className="absolute bottom-20 -left-8 h-10 w-16 bg-blue" />
					<div className="absolute right-10 bottom-0 h-3 w-10 bg-green" />
				</div>
			</article>
		</div>
	);
};
