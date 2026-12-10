import { EventFormExportButton } from '@/components/event-form/event-form-export-button';

import { HelperFormControls } from './helper-form-controls';
import { HelperFormThumbnail } from './helper-form-thumbnail';
import { useHelperForm } from './use-helper-form';

export const HelperForm = () => {
	const { isCompleted, form, thumbnailRef, handleThumbnailExport } =
		useHelperForm();

	return (
		<form
			onSubmit={handleThumbnailExport}
			className="flex flex-col gap-y-4 md:flex-row md:gap-x-6"
		>
			<div className="flex flex-1 flex-col gap-y-4">
				<HelperFormControls form={form} />
				<EventFormExportButton isDisabled={!isCompleted} />
			</div>
			<HelperFormThumbnail form={form} ref={thumbnailRef} />
		</form>
	);
};
