import { EventFormExportButton } from '@/components/event-form/event-form-export-button';

import { DuoSpeakersFormControls } from './duo-speakers-form-controls';
import { DuoSpeakersFormThumbnail } from './duo-speakers-form-thumbnail';
import { useDuoSpeakersForm } from './use-duo-speakers-form';

export const DuoSpeakersForm = () => {
	const { isCompleted, form, thumbnailRef, handleThumbnailExport } =
		useDuoSpeakersForm();

	return (
		<form
			onSubmit={handleThumbnailExport}
			className="flex flex-col gap-y-4 md:flex-row md:gap-x-6"
		>
			<div className="flex flex-1 flex-col gap-y-4">
				<DuoSpeakersFormControls form={form} />
				<EventFormExportButton isDisabled={!isCompleted} />
			</div>
			<div>
				<DuoSpeakersFormThumbnail form={form} ref={thumbnailRef} />
			</div>
		</form>
	);
};
