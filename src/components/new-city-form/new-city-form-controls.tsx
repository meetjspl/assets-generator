import {
	Card,
	CardBody,
	CardHeader,
	Checkbox,
	Input,
	Select,
	SelectItem,
} from '@heroui/react';
import { Controller } from 'react-hook-form';

import { cities } from '@/data/cities';

import type { UseFormReturn } from 'react-hook-form';

import type { NewCityFormValues } from './new-city-form-schema';

const ORGANIZER_INDEXES = [0, 1] as const;

interface NewCityFormControlsProps {
	readonly form: UseFormReturn<NewCityFormValues>;
}

export const NewCityFormControls = ({
	form: { control },
}: NewCityFormControlsProps) => (
	<>
		{ORGANIZER_INDEXES.map(index => (
			<Card key={index} shadow="sm">
				<CardHeader>
					<span className="font-semibold">Organizer {index + 1}</span>
				</CardHeader>
				<CardBody className="gap-y-4">
					<div className="flex gap-x-4">
						<Controller
							control={control}
							name={`organizers.${index}.firstName`}
							render={({ field: { onChange, ...field } }) => (
								<Input
									label="First name"
									placeholder="Enter a first name"
									isRequired
									onValueChange={onChange}
									{...field}
								/>
							)}
						/>
						<Controller
							control={control}
							name={`organizers.${index}.lastName`}
							render={({ field: { onChange, ...field } }) => (
								<Input
									label="Last name"
									placeholder="Enter a last name"
									isRequired
									onValueChange={onChange}
									{...field}
								/>
							)}
						/>
					</div>
					<Controller
						control={control}
						name={`organizers.${index}.photo`}
						render={({ field: { onChange } }) => (
							<Input
								type="file"
								accept="image/*"
								label="Photo (optional)"
								description="Recommended: 800×1800 px (4:9 portrait), person centred"
								onChange={({ target: { files } }) =>
									onChange(files?.[0] ?? undefined)
								}
							/>
						)}
					/>
				</CardBody>
			</Card>
		))}
		<Controller
			control={control}
			name="city"
			render={({ field: { value, onChange, ...field } }) => (
				<Select
					label="City"
					placeholder="Select a city"
					isRequired
					selectedKeys={value ? [value] : []}
					onChange={({ target: { value } }) => onChange(value)}
					{...field}
				>
					{cities.map(city => (
						<SelectItem key={city}>{city}</SelectItem>
					))}
				</Select>
			)}
		/>
		<Controller
			control={control}
			name="showHero"
			render={({ field: { value, onChange, ...field } }) => (
				<Checkbox isSelected={value} onValueChange={onChange} {...field}>
					Show city hero next to the logo
				</Checkbox>
			)}
		/>
	</>
);
