import { useLayoutEffect, useRef, useState } from 'react';

import { EventFormThumbnailDetails } from '@/components/event-form/event-form-thumbnail/event-form-thumbnail-details';
import { EventFormThumbnailMeetjsLogo } from '@/components/event-form/event-form-thumbnail/event-form-thumbnail-meetjs-logo';
import { SpeakerPhoto } from '@/components/speaker-photo';
import { formatDate } from '@/lib/date-formatter';
import { getInitials } from '@/lib/get-initials';
import { useObjectUrl } from '@/lib/use-object-url';

import type { Ref, RefObject } from 'react';
import type { UseFormReturn } from 'react-hook-form';

import type {
	DuoSpeakerValues,
	DuoSpeakersFormValues,
} from './duo-speakers-form-schema';

const NAME_SIZES = ['text-3xl', 'text-2xl', 'text-xl'] as const;

/**
 * Picks the largest name size at which the text column does not overflow,
 * so the date line always stays inside the graphic. Re-measured whenever the text changes.
 */
const useFittingNameSize = (
	columnRef: RefObject<HTMLDivElement | null>,
	text: string,
) => {
	const [fit, setFit] = useState({ text, index: 0 });
	const index = fit.text === text ? fit.index : 0;

	useLayoutEffect(() => {
		const column = columnRef.current;
		if (!column) return;

		const overflows = column.scrollHeight > column.clientHeight;
		const next = overflows ? Math.min(index + 1, NAME_SIZES.length - 1) : index;

		if (fit.text !== text || next !== index) setFit({ text, index: next });
	}, [columnRef, index, fit.text, text]);

	return NAME_SIZES[index];
};

interface DuoSpeakerPanelProps {
	readonly speaker?: Partial<DuoSpeakerValues>;
	readonly className?: string;
}

const DuoSpeakerPanel = ({ speaker, className = '' }: DuoSpeakerPanelProps) => {
	const photoUrl = useObjectUrl(speaker?.photo);

	return (
		<div className={`relative overflow-hidden ${className}`}>
			{photoUrl ? (
				<SpeakerPhoto url={photoUrl} />
			) : (
				<div className="flex h-full items-center justify-center text-7xl font-bold">
					{getInitials(speaker?.firstName, speaker?.lastName)}
				</div>
			)}
		</div>
	);
};

interface DuoSpeakersFormThumbnailProps {
	readonly form: UseFormReturn<DuoSpeakersFormValues>;
	readonly ref: Ref<HTMLDivElement>;
}

export const DuoSpeakersFormThumbnail = ({
	form,
	ref,
}: DuoSpeakersFormThumbnailProps) => {
	const values = form.watch();
	const [first, second] = values.speakers ?? [];
	const columnRef = useRef<HTMLDivElement>(null);
	const nameSize = useFittingNameSize(
		columnRef,
		JSON.stringify([
			first?.firstName,
			first?.lastName,
			second?.firstName,
			second?.lastName,
			values.talkTitle,
			values.talkSubtitle,
		]),
	);
	const details = [
		values.date && formatDate(values.date),
		values.city && `meet.js ${values.city}`,
	]
		.filter(Boolean)
		.join(' // ');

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
					{/* The wrapper keeps the flex column from squeezing the logo when the text is long. */}
					<div className="shrink-0">
						<EventFormThumbnailMeetjsLogo />
					</div>
					<p className="mt-8 text-lg font-bold tracking-widest text-blue uppercase">
						Duo talk
					</p>
					<h2 className={`mt-2 ${nameSize} leading-tight font-bold text-white`}>
						{first?.firstName} {first?.lastName}
						<br />
						<span className="text-green">&amp;</span> {second?.firstName}{' '}
						{second?.lastName}
					</h2>
					<p className="mt-6 line-clamp-2 shrink-0 text-2xl font-bold text-blue">
						{values.talkTitle}
					</p>
					{values.talkSubtitle && (
						<p className="mt-1 line-clamp-2 shrink-0 text-lg font-medium text-white/75">
							{values.talkSubtitle}
						</p>
					)}
					<EventFormThumbnailDetails
						details={details}
						className="mt-auto mb-14"
					/>
				</div>
				<div className="relative grid grid-cols-2">
					<DuoSpeakerPanel speaker={first} className="bg-white text-purple" />
					<DuoSpeakerPanel speaker={second} className="bg-blue text-white" />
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
