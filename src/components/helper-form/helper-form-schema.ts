import { z } from 'zod/v4';

import { helperRoleIds } from '@/data/helper-roles';

export const helperFormSchema = z.object({
	role: z.enum(helperRoleIds),
	firstName: z.string().min(1),
	lastName: z.string().optional(),
	headline: z.string().optional(),
	handle: z.string().optional(),
	city: z.string().min(1),
	date: z.date(),
	photo: z.file().optional(),
});

export type HelperFormValues = z.infer<typeof helperFormSchema>;
