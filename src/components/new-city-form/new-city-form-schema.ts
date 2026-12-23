import { z } from 'zod/v4';

export const EMPTY_ORGANIZER = {
	firstName: '',
	lastName: '',
};

const organizerSchema = z.object({
	firstName: z.string().min(1),
	lastName: z.string().min(1),
	photo: z.file().optional(),
});

export const newCityFormSchema = z.object({
	organizers: z.tuple([organizerSchema, organizerSchema]),
	city: z.string().min(1),
	showHero: z.boolean(),
});

export type NewCityFormValues = z.infer<typeof newCityFormSchema>;
export type OrganizerValues = z.infer<typeof organizerSchema>;
