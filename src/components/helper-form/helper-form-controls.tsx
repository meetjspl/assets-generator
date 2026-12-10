import { DatePicker, Input, Select, SelectItem } from '@heroui/react';
import { fromDate, getLocalTimeZone } from '@internationalized/date';
import { Controller } from 'react-hook-form';

import { cities } from '@/data/cities';
import { helperRoleIds, helperRoles } from '@/data/helper-roles';

import type { UseFormReturn } from 'react-hook-form';

import type { HelperFormValues } from './helper-form-schema';

interface HelperFormControlsProps {
	readonly form: UseFormReturn<HelperFormValues>;
}

export const HelperFormControls = ({
	form: { control, watch },
}: HelperFormControlsProps) => (
	<>
		<Controller
			control={control}
			name="role"
			render={({ field: { value, onChange, ...field } }) => (
				<Select
					label="Role"
					placeholder="Select a role"
					isRequired
					disallowEmptySelection
					selectedKeys={value ? [value] : []}
					onChange={({ target: { value } }) => onChange(value)}
					{...field}
				>
					{helperRoleIds.map(role => (
						<SelectItem key={role}>{helperRoles[role].label}</SelectItem>
					))}
				</Select>
			)}
		/>
		<div className="flex gap-x-4">
			<Controller
				control={control}
				name="firstName"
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
				name="lastName"
				render={({ field: { onChange, ...field } }) => (
					<Input
						label="Last name (optional)"
						placeholder="Enter a last name"
						onValueChange={onChange}
						{...field}
					/>
				)}
			/>
		</div>
		<Controller
			control={control}
			name="headline"
			render={({ field: { onChange, ...field } }) => (
				<Input
					label="Headline (optional)"
					placeholder={helperRoles[watch('role')].defaultHeadline}
					onValueChange={onChange}
					{...field}
				/>
			)}
		/>
		<Controller
			control={control}
			name="handle"
			render={({ field: { onChange, ...field } }) => (
				<Input
					label="Instagram / portfolio (optional)"
					placeholder="e.g. @jane.shoots or janeshoots.com"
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
		<Controller
			control={control}
			name="photo"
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
	</>
);
