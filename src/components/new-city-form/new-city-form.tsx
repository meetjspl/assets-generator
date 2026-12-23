import { EventFormExportButton } from '@/components/event-form/event-form-export-button';

import { NewCityFormControls } from './new-city-form-controls';
import { NewCityFormThumbnail } from './new-city-form-thumbnail';
import { useNewCityForm } from './use-new-city-form';

export const NewCityForm = () => {
	const { isCompleted, form, thumbnailRef, handleThumbnailExport } =
		useNewCityForm();

	return (
		<form
			onSubmit={handleThumbnailExport}
			className="flex flex-col gap-y-4 md:flex-row md:gap-x-6"
		>
			<div className="flex flex-1 flex-col gap-y-4">
				<NewCityFormControls form={form} />
				<EventFormExportButton isDisabled={!isCompleted} />
			</div>
			<div>
				<NewCityFormThumbnail form={form} ref={thumbnailRef} />
			</div>
		</form>
	);
};
