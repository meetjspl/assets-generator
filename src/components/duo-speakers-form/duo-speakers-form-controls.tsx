import {
	Card,
	CardBody,
	CardHeader,
	DatePicker,
	Input,
	Select,
	SelectItem,
} from '@heroui/react';
import { fromDate, getLocalTimeZone } from '@internationalized/date';
import { Controller } from 'react-hook-form';

import { cities } from '@/data/cities';

import type { UseFormReturn } from 'react-hook-form';

import type { DuoSpeakersFormValues } from './duo-speakers-form-schema';

const SPEAKER_INDEXES = [0, 1] as const;

interface DuoSpeakersFormControlsProps {
	readonly form: UseFormReturn<DuoSpeakersFormValues>;
}

export const DuoSpeakersFormControls = ({
	form: { control },
}: DuoSpeakersFormControlsProps) => (
	<>
		{SPEAKER_INDEXES.map(index => (
			<Card key={index} shadow="sm">
				<CardHeader>
					<span className="font-semibold">Speaker {index + 1}</span>
				</CardHeader>
				<CardBody className="gap-y-4">
					<div className="flex gap-x-4">
						<Controller
							control={control}
							name={`speakers.${index}.firstName`}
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
							name={`speakers.${index}.lastName`}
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
						name={`speakers.${index}.photo`}
						render={({ field: { onChange } }) => (
							<Input
								type="file"
								accept="image/*"
								label="Photo (optional)"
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
			name="talkTitle"
			render={({ field: { onChange, ...field } }) => (
				<Input
					label="Talk title"
					placeholder="Enter a talk title"
					isRequired
					onValueChange={onChange}
					{...field}
				/>
			)}
		/>
		<Controller
			control={control}
			name="talkSubtitle"
			render={({ field: { onChange, ...field } }) => (
				<Input
					label="Talk subtitle (optional)"
					placeholder="Enter a talk subtitle"
					onValueChange={onChange}
					{...field}
				/>
			)}
		/>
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
			name="date"
			render={({ field: { value, onChange, ...field } }) => (
				<DatePicker
					label="Date"
					isRequired
					granularity="day"
					value={value ? fromDate(value, getLocalTimeZone()) : null}
					onChange={dateTime => onChange(dateTime?.toDate() ?? null)}
					{...field}
				/>
			)}
		/>
	</>
);
